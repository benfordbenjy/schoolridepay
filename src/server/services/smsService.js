import { sendSms } from '@/src/server/adapters/sms'

// SMS Outbox & Queue Service

export async function queueHouseholdReminder({
  workspaceId,
  parentId,
  parentPhone,
  parentName,
  childrenNames,
  householdBalance,
  termName,
  dueDate,
  messageType
}) {
  if (!parentPhone) {
    console.log(`[SMS] Skipping reminder for parent ${parentName}: No phone number provided.`)
    return { success: false, reason: 'No phone number' }
  }

  // 1. Zero balance suppression check
  if (householdBalance <= 0) {
    console.log(`[SMS] Suppressing reminder for ${parentName}: Household balance is zero (KSh 0).`)
    return { success: false, reason: 'Zero balance suppressed' }
  }

  // 2. Construct polite, neutral Kenyan English message
  let message = ''
  if (messageType === 'term_notice') {
    d
    message = `Dear ${parentName}, transport fee notice for ${termName} for ${childrenNames}. Total due: KSh ${householdBalance.toLocaleString()}. Pay via M-Pesa Till 543210. Thank you - Alpha Transporters.`
  } else if (messageType === 'overdue') {
    message = `Dear ${parentName}, reminder that transport arrears for ${termName} for ${childrenNames} total KSh ${householdBalance.toLocaleString()}, due by ${dueDate}. Please clear via Till 543210. - Alpha Transporters.`
  } else {
    message = `Dear ${parentName}, transport balance for ${termName} for ${childrenNames} is KSh ${householdBalance.toLocaleString()}, due ${dueDate}. Pay via Till 543210. - Alpha Transporters.`
  }

  const idempotencyKey = `${workspaceId}-${parentId}-${termName}-${messageType}-${dueDate}`

  // Dispatch via SMS adapter
  const result = await sendSms({
    to: parentPhone,
    message,
    idempotencyKey
  })

  return {
    success: result.success,
    providerMessageId: result.providerMessageId,
    message,
  }
}
