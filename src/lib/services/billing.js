import { createClient } from '@/src/lib/supabase/client'

// Billing & Payment Service Layer

export async function getTerms(workspaceId) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('terms')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('start_date', { ascending: false })

  if (error) throw error
  return data || []
}

export async function createTerm(workspaceId, termData) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('terms')
    .insert({
      workspace_id: workspaceId,
      name: termData.name,
      start_date: termData.startDate,
      due_date: termData.dueDate,
      end_date: termData.endDate,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function generateInvoices(workspaceId, termId, defaultAmount, overrides = {}) {
  const supabase = createClient()
  
  // Fetch active children for workspace
  const { data: children, error: childError } = await supabase
    .from('children')
    .select('id, parent_id')
    .eq('workspace_id', workspaceId)

  if (childError) throw childError

  const invoicesToInsert = children.map(child => ({
    workspace_id: workspaceId,
    child_id: child.id,
    term_id: termId,
    amount: overrides[child.id] !== undefined ? overrides[child.id] : defaultAmount,
    status: 'pending'
  }))

  const { data, error } = await supabase
    .from('invoices')
    .insert(invoicesToInsert)
    .select()

  if (error) throw error
  return data
}

export async function recordPaymentAtomic(workspaceId, paymentData, allocations) {
  const supabase = createClient()
  
  // Call PostgreSQL RPC function `record_payment_with_allocations`
  const { data, error } = await supabase.rpc('record_payment_with_allocations', {
    p_workspace_id: workspaceId,
    p_parent_id: paymentData.parentId,
    p_amount: paymentData.amount,
    p_payment_method: paymentData.paymentMethod,
    p_reference_code: paymentData.referenceCode,
    p_notes: paymentData.notes,
    p_allocations: allocations
  })

  if (error) throw error
  return data
}

export async function reversePaymentAtomic(workspaceId, paymentId, reason) {
  const supabase = createClient()

  const { data, error } = await supabase.rpc('reverse_payment', {
    p_workspace_id: workspaceId,
    p_payment_id: paymentId,
    p_reason: reason
  })

  if (error) throw error
  return data
}
