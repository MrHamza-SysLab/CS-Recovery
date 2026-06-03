import { ArrivalScenario, RootCause, EscalationEvent, LeadershipSituation, RecoveryAction, DynamicEvent, Badge } from '../types';

// Let's define 10 Arrival Scenarios (Stage 1)
export const arrivalScenarios: ArrivalScenario[] = [
  {
    id: 'delayed_intl_transfer',
    title: 'Delayed International Transfer',
    description: 'Hassan Raza submitted an urgent high-value international transfer yesterday to secure a business cargo booking. The funds have not reached the beneficiary.',
    initialDialogue: 'I submitted my international transfer request yesterday. It is a time-sensitive payment for my business, and the cargo booking will expire in two hours! Why has nothing happened? This is unacceptable!',
    options: [
      {
        id: 'delay_opt_empathetic',
        text: 'Acknowledge the urgency immediately, escort Mr. Raza to the private Golden Plus lounge, and promise to personally audit the transaction track.',
        feedback: 'Excellent service stance. Escorting the highly frustrated premium client to a private space prevents scene escalation in the public lobby and gives him direct validation.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, Communication: 10 }
      },
      {
        id: 'delay_opt_procedural',
        text: "Tell him standard international SWIFT transfers can take 24–48 hours, and ask him to wait while you check if the processing queue is clear.",
        feedback: 'While factually accurate, defensive compliance talk shifts the blame to standard system limits and makes the client feel ignored or marginalized.',
        scores: { EmotionalIntelligence: -5, CustomerFocus: -10, Communication: 5 }
      },
      {
        id: 'delay_opt_defensive',
        text: 'Remind him that the branch did its part, and suggest that the receiving bank in the destination territory might be experiencing clearance lag.',
        feedback: 'Deflecting blame onto other institutions destroys the premium customer relationship and offers zero reassurance for his business emergency.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -15, Communication: -5 }
      }
    ]
  },
  {
    id: 'atm_dispute',
    title: 'ATM Cash Retraction Dispute',
    description: 'Hassan attempted to withdraw $5,000 from the premium ATM last night. The machine did not dispense cash, but his account was debited.',
    initialDialogue: "Your branch's VIP lobby ATM literally stole high-value cash from me last night! My card was debited immediately, but no cash came out! I had to delay a vendor deposit!",
    options: [
      {
        id: 'atm_opt_empathetic',
        text: 'Express deep regret for the operational error, assure him that the cash-in-transit reconciliation log will be reviewed instantly, and offer refreshment in your office.',
        feedback: 'Very strong. Reassuring him of immediate operational audit while removing him from public view maintains trust and keeps tension manageable.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, Communication: 10 }
      },
      {
        id: 'atm_opt_procedural',
        text: 'Request him to write a formal reconciliation letter and mention that such ATM reversals typically require 7 to 10 banking business days.',
        feedback: "Telling a HNW customer to write a formal request and wait 10 days for their own cash triggers intense frustration.",
        scores: { EmotionalIntelligence: -5, CustomerFocus: -15, ProblemSolving: 5 }
      },
      {
        id: 'atm_opt_defensive',
        text: 'State that since cash withdrawals are handled by automated vendor networks, the branch is not responsible for real-time machine hardware faults.',
        feedback: 'Abysmal service. Shirking operational accountability because of third-party networks severely breaks basic relationship standards.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -20, ServiceRecovery: -10 }
      }
    ]
  },
  {
    id: 'debit_card_blocked',
    title: 'High-Net-Worth Debit Card Blocked',
    description: 'Hassan tried to settle a five-star dining bill with multiple international business clients, but his premium debit card was declined due to a security block.',
    initialDialogue: 'I was hosting a critical business dinner with overseas investors last night, and my premium card was declined in front of everyone! The sheer embarrassment! Why was my card flagged without warning?',
    options: [
      {
        id: 'card_opt_empathetic',
        text: 'Validate the intense social embarrassment, apologise sincerely for the distress caused to his professional reputation, and immediately summon the Card Security Desk.',
        feedback: 'Highly reassuring. Validating the emotional and social impact is key. Addressing security protocols proactively resolves the core operational friction.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, Communication: 12 }
      },
      {
        id: 'card_opt_procedural',
        text: 'Advise him that card security parameters are maintained automatically by central fraud algorithms to protect him, so he should have notified the bank about his schedule.',
        feedback: 'Implicitly blaming the customer for not pre-notifying security is highly patronizing and ignores his immediate reputational concern.',
        scores: { EmotionalIntelligence: -10, CustomerFocus: -10, Communication: -5 }
      },
      {
        id: 'card_opt_defensive',
        text: 'Note that the card center operates on a separate hotline and tell him to call the number on the back of his card to answer the security questions himself.',
        feedback: 'Forcing a premium high-net-worth client to self-service standard hotlines in a crisis reflects complete absence of branch leadership support.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -20, Leadership: -10 }
      }
    ]
  },
  {
    id: 'loan_processing_delay',
    title: 'Commercial Property Loan Delay',
    description: 'Hassan Raza submitted a commercial loan application for his new company offices. The credit committee has not updated the deal status, jeopardising his contract.',
    initialDialogue: 'The seller of the downtown commercial building gave me an ultimatum! If my loan approval letter is not delivered today, my transaction deposit is forfeit! What on earth is your credit team doing?',
    options: [
      {
        id: 'loan_opt_empathetic',
        text: 'Agree that his capital is on the line, usher him to a secure workspace, and initiate an direct hotline check with the Head of Commercial Underwriting.',
        feedback: 'Perfect. High-priority intervention and direct outreach to corporate underwriters shows genuine ownership of the high business risk.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, Communication: 10 }
      },
      {
        id: 'loan_opt_procedural',
        text: 'Explain that underwriting reviews have tight regulatory compliance criteria and checking property valuation is a standard process that cannot be rushed.',
        feedback: 'Hassan is not interested in credit guidelines when his business deposit is actively at risk. Procedural explanations feel like cold stalling.',
        scores: { EmotionalIntelligence: -5, CustomerFocus: -10, ProblemSolving: 5 }
      },
      {
        id: 'loan_opt_defensive',
        text: 'Suggest that because he provided his audited statements late last month, any credit panel delay is an expected consequence.',
        feedback: 'Pointing fingers and blaming historical submission timeline blocks collaborative problem-solving and severely harms the relationship.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -20, Communication: -15 }
      }
    ]
  },
  {
    id: 'cheque_clearance_issue',
    title: 'High-Value Cheque Dishonoured',
    description: "A major commercial supplier presented Hassan's premium cheque. It was returned unpaid due to a signature mismatch alert, triggering legal warnings.",
    initialDialogue: 'I was issued a corporate legal notice today because you dishonoured my business cheque of $45,000! My account holds triple that balance! How dare you damage my corporate standing?',
    options: [
      {
        id: 'cheque_opt_empathetic',
        text: 'Express absolute shock and regret, inspect the image match archive immediately, and offer to issue an official bank letter of explanation to his supplier.',
        feedback: 'Excellent choice. Offering an official letter of apology to his supplier directly addresses the core damage to his corporate standing.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, ServiceRecovery: 15 }
      },
      {
        id: 'cheque_opt_procedural',
        text: 'Explain that fraud systems are programmed to bounce cheques with any visual deviation, which is done strictly to safeguard his own funds from theft.',
        feedback: 'While security is critical, dismissing a corporate legal crisis as a necessary standard security measure makes the customer feel abandoned.',
        scores: { EmotionalIntelligence: -5, CustomerFocus: -10, Communication: 5 }
      },
      {
        id: 'cheque_opt_defensive',
        text: 'Point out that Hassan signed the cheque in a rush, leading to a signature that did not match his recorded specimen on our servers.',
        feedback: 'Blaming the physical signature of the client itself when his business reputation is actively compromised builds immense resentment.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -15, ProblemSolving: -5 }
      }
    ]
  },
  {
    id: 'mobile_banking_complaint',
    title: 'Mobile App Asset Freeze',
    description: 'Hassan’s mobile app registered an error message claiming "Account Frozen—Regulatory Review", preventing him from authorizing salary payments.',
    initialDialogue: 'Your mobile banking application suddenly froze my profile and claims my corporate accounts are locked for verification! My staff is waiting for payroll today! Resolve this now!',
    options: [
      {
        id: 'app_opt_empathetic',
        text: 'Express full solidarity with his staff payroll stress, request the KYC/AML status file instantly, and coordinate with the Central operations desk for priority override.',
        feedback: 'Outstanding. Handling employee payroll issues requires swift, empathetic leadership and immediate administrative action.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, ProblemSolving: 10 }
      },
      {
        id: 'app_opt_procedural',
        text: 'Inform him that automatic AML freeze is controlled by regional compliance engines and the branch manager has no direct controls to bypass digital flags.',
        feedback: 'Claiming helpless compliance isolation weakens your leadership stance and makes the bank feel robotic and indifferent.',
        scores: { EmotionalIntelligence: -10, CustomerFocus: -10, Leadership: -10 }
      },
      {
        id: 'app_opt_defensive',
        text: 'Admonish him for ignoring previous warning emails that asked him to submit updated trade licenses to prevent digital profiling stops.',
        feedback: 'Chastising the client for omitted administrative emails in front of the lobby will make him immediately request account closure.',
        scores: { EmotionalIntelligence: -20, CustomerFocus: -20, Communication: -10 }
      }
    ]
  },
  {
    id: 'failed_inward_remittance',
    title: 'Failed Corporate Remittance',
    description: 'An international client of Hassan transmitted a wire transfer of $120,000. It was sent 4 days ago, but the funds are lost in transit.',
    initialDialogue: 'An overseas distributor sent $120,000 to my account last week. They provided a SWIFT receipt, but my balance is unchanged! Where are my funds? Are they lost in your database?',
    options: [
      {
        id: 'remit_opt_empathetic',
        text: 'Ensure him that the funds are traceable, take copy of the SWIFT receipt, and engage the treasury clearing desk for a fast tracing process.',
        feedback: 'Perfect response. Reassuring him of asset safety while concrete tracing tracks are started maintains calm professional control.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 13, ProblemSolving: 12 }
      },
      {
        id: 'remit_opt_procedural',
        text: 'Advise him that incoming wire transfers can get routed through multiple foreign intermediary banks, and the sender must trigger the trace from their side.',
        feedback: 'Pushing the tracing burden back to the sender’s bank is technically defensive and leaves the premium client feeling unsupported.',
        scores: { EmotionalIntelligence: -5, CustomerFocus: -12, ServiceRecovery: 5 }
      },
      {
        id: 'remit_opt_defensive',
        text: 'Mention that the bank processing systems never delete or lose money, so the sender must have provided false receipts or wrong bank routing routing cords.',
        feedback: 'Implicitly accusing his international client of fraud or error is a catastrophic communication failure.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -18, Communication: -12 }
      }
    ]
  },
  {
    id: 'priority_service_complaint',
    title: 'Priority Banking Service Breach',
    description: 'Hassan queued in the public lobby for 45 minutes because the dedicated Premium Relationship Desk was unmanned.',
    initialDialogue: 'I pay premium monthly service fees for a dedicated Wealth Relationship Desk! Today I sat in the common queue for 45 minutes while your officer had coffee! Where is the premium service?',
    options: [
      {
        id: 'priority_opt_empathetic',
        text: 'Apologise directly for the severe service failure, accompany him back to the private desk, and explain that you are initiating a disciplinary review of desk attendance.',
        feedback: 'Highly appropriate. Owning the service gap and immediately reinstating the promised premium environment is key to retention.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, Leadership: 10 }
      },
      {
        id: 'priority_opt_procedural',
        text: 'Inform him that several officers were called to an unscheduled morning compliance meeting, so a brief lobby delay was unfortunately unavoidable.',
        feedback: 'Explaining internal administrative meetings is completely meaningless to a premium client whose time has been wasted.',
        scores: { EmotionalIntelligence: -5, CustomerFocus: -10, Leadership: -5 }
      },
      {
        id: 'priority_opt_defensive',
        text: 'Suggest that since other clients also have urgent matters, his premium tier does not automatically guarantee instant priority service during peak hours.',
        feedback: 'A shocking statement that directly contradicts the bank’s marketing promise for priority accounts, immediately destroying client trust.',
        scores: { EmotionalIntelligence: -18, CustomerFocus: -22, Communication: -15 }
      }
    ]
  },
  {
    id: 'branch_service_delay',
    title: 'Repeated Branch Operational Delays',
    description: 'Hassan experienced repeated lobby delays on three consecutive branch visits this week for simple cash deposits.',
    initialDialogue: 'This is my third visit this week, and each time I have waited over half an hour just to deposit cash! Your cash counters are incredibly slow and understaffed!',
    options: [
      {
        id: 'branch_opt_empathetic',
        text: 'Apologise for the systematic failure, arrange for a Teller to handle his deposit in your office, and commit to optimizing the counter headcount.',
        feedback: 'Exquisite service recovery. Solving his immediate transaction need in comfort while addressing the underlying staffing concern demonstrates elite leadership.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, ServiceRecovery: 10 }
      },
      {
        id: 'branch_opt_procedural',
        text: 'Explain that current security and audit regulations require multiple authentication steps for cash, which consumes transaction buffer time.',
        feedback: 'Justifying administrative inefficiencies by citing audit parameters does not resolve structural customer frustration.',
        scores: { EmotionalIntelligence: -5, CustomerFocus: -10, ServiceRecovery: 5 }
      },
      {
        id: 'branch_opt_defensive',
        text: 'Point out that since most businesses have migrated to digital deposit channels, he should use the smart CDMs in the outer lobby instead of queuing.',
        feedback: "Shaming a premium client for using human teller services instead of digital kiosks is highly offensive and lacks empathy.",
        scores: { EmotionalIntelligence: -15, CustomerFocus: -15, Leadership: -10 }
      }
    ]
  },
  {
    id: 'incorrect_account_charge',
    title: 'Incorrect Commercial Account Charges',
    description: 'Hassan’s corporate account was debited $1,200 labeled as "Out-Of-Territory Account Maintenance Fee" in error.',
    initialDialogue: 'Your branch debited $1,200 from my corporate account for some bogus "Out-Of-Territory Maintenance Fee"! I have explicit waiver terms signed by your previous District Leader!',
    options: [
      {
        id: 'charge_opt_empathetic',
        text: 'Reassure him that historical corporate waiver records will be protected, review the pricing sheet, and promise a swift refund authorization.',
        feedback: 'Sincere validation and immediate pledge to review and reverse unauthorized operational penalties is the path to supreme recovery.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, ProblemSolving: 10 }
      },
      {
        id: 'charge_opt_procedural',
        text: "Note that fee sweeps are controlled by centralized billing servers and a waiver requires formal documentation and standard regional billing committee review.",
        feedback: 'Citing remote billing committees makes the customer feel trapped in a cold corporate machine with no immediate branch advocate.',
        scores: { EmotionalIntelligence: -5, CustomerFocus: -10, ProblemSolving: 5 }
      },
      {
        id: 'charge_opt_defensive',
        text: 'Suggest that since fee waivers expire annually, the charge is valid and his failure to renew his premium status dossier triggered the sweep.',
        feedback: 'Blaming the client for systemic waiver expiration without notice is a major customer focus failure.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -15, ServiceRecovery: -10 }
      }
    ]
  }
];

// Let's define 8 Root Causes for Stage 2 Fact Finding
export const rootCauses: RootCause[] = [
  {
    id: 'missing_docs',
    title: 'Missing KYC Credentials Data',
    description: 'The compliance engine placed a hold because the customer’s scanned Trade License was outdated on corporate records.',
    internalNotes: 'Client renewed their commercial license with the state, but did not update the bank files. Fatima failed to flag this during his profile review last month.',
    questions: [
      {
        id: 'q_missing_docs_1',
        text: 'What should be the primary analytical step to establish state of the transaction delay?',
        options: [
          { id: 'q_md1_a', text: 'Cross-check the central core database status with the state commercial license database to confirm the expiry date of his documentation.', isCorrect: true, feedback: 'Correct! Reviewing database files yields objective proof of structural compliance holds.', scores: { ProblemSolving: 15, CustomerFocus: 5 } },
          { id: 'q_md1_b', text: 'Assume the central IT system is malfunctioning and request a system restart from regional support desk.', isCorrect: false, feedback: 'Wrong assumption. System failures should not be guessed without initial diagnostics.', scores: { ProblemSolving: -5 } },
          { id: 'q_md1_c', text: 'Ask Hassan that he must prove his business licence is legal before the branch manager does any inquiry.', isCorrect: false, feedback: 'Insulting a premium client by questioning the legality of his license is unacceptable.', scores: { CustomerFocus: -15, ProblemSolving: -10 } }
        ]
      },
      {
        id: 'q_missing_docs_2',
        text: 'How can we resolve this compliance blockage while preserving Hassan’s comfort?',
        options: [
          { id: 'q_md2_a', text: 'Obtain the latest license copy digitally from the business registry directly, and submit a high-priority override request to Compliance.', isCorrect: true, feedback: 'Superb! Taking the administrative burden off the client demonstrates proactive customer service.', scores: { ProblemSolving: 15, ServiceRecovery: 10 } },
          { id: 'q_md2_b', text: 'Ask Hassan to walk home, fetch the paper documents in person, and wait in the lobby.', isCorrect: false, feedback: 'Forcing a premium client to run errands to fix our operational hold is terrible practice.', scores: { CustomerFocus: -15, ServiceRecovery: -10 } },
          { id: 'q_md2_c', text: 'Submit a generic support ticket to compliance and tell Hassan to wait until next week for reviews.', isCorrect: false, feedback: 'A passive support approach shows low problem-solving speed and increases relationship risk.', scores: { ProblemSolving: -5, ServiceRecovery: -5 } }
        ]
      }
    ]
  },
  {
    id: 'staff_oversight',
    title: 'Staff Processing Oversight',
    description: 'A newly appointed junior staff officer sat on the transaction without forwarding it to the clearing hub.',
    internalNotes: 'Fatima received his signed transfer request form but placed it in the pending tray, assuming the central hub sweeps the tray automatically.',
    questions: [
      {
        id: 'q_staff_oversight_1',
        text: 'Which action best pinpoints the delay in the queue workflow?',
        options: [
          { id: 'q_so1_a', text: 'Conduct an audit of the physical and virtual inbox of the customer desk to trace the exact paper flow path.', isCorrect: true, feedback: 'Excellent! Physical and system audits isolate the exact point of processing blockages.', scores: { ProblemSolving: 15, Leadership: 5 } },
          { id: 'q_so1_b', text: 'Accuse the central hub processors of ignoring the daily branch queue dispatch.', isCorrect: false, feedback: 'Blaming other departments before auditing your own branch shows weak accountability.', scores: { Leadership: -5, ProblemSolving: -5 } },
          { id: 'q_so1_c', text: 'Ask the IT support to run a server-wide diagnostics audit on the regional messaging gateway databases.', isCorrect: false, feedback: 'Engaging enterprise IT support for a local operational delay is overkill and delays recovery.', scores: { ProblemSolving: -5 } }
        ]
      },
      {
        id: 'q_staff_oversight_2',
        text: 'How should you manage the discovered staff error internally during the analysis phase?',
        options: [
          { id: 'q_so2_a', text: 'Document the processing slip, process the transaction under high-priority management credentials, and defer coaching to private session.', isCorrect: true, feedback: 'Correct! Repairing the issue and protecting employee dignity is textbook leadership.', scores: { ProblemSolving: 15, Leadership: 15 } },
          { id: 'q_so2_b', text: 'Severely reprimand Fatima in front of Hassan to show that you are taking strict disciplinary measures.', isCorrect: false, feedback: 'Humiliating staff in front of clients destroys morale and makes the bank look deeply disorganized.', scores: { Leadership: -20, EmotionalIntelligence: -15 } },
          { id: 'q_so2_c', text: 'Conceal the staff member error from the client by claiming the transaction was blocked by foreign regulatory servers.', isCorrect: false, feedback: 'Using fake compliance excuses breaks transparency. If the lie is discovered, trust is gone.', scores: { ProblemSolving: -10, Communication: -10 } }
        ]
      }
    ]
  },
  {
    id: 'system_downtime',
    title: 'Core Banking Database Downtime',
    description: 'The core transaction processing platform was unavailable during the overnight clearance sweep.',
    internalNotes: 'Central IT team ran a major security patch which crashed the international ledger queue from 1 AM to 5 AM, delaying standard daily sweeps.',
    questions: [
      {
        id: 'q_sys_d1',
        text: 'How should the branch verify the exact timeline of the technical glitch?',
        options: [
          { id: 'q_sd1_a', text: 'Request the system status log and patch release dossier from the Enterprise IT Security Officer.', isCorrect: true, feedback: 'Perfect. Reviewing official IT patch logs delivers reliable forensic data.', scores: { ProblemSolving: 25 } },
          { id: 'q_sd1_b', text: 'Test client login repeatedly with test balances to see if the interface errors out.', isCorrect: false, feedback: 'Vague testing on active databases is inefficient and does not pinpoint historical sweep failures.', scores: { ProblemSolving: -5 } },
          { id: 'q_sd1_c', text: 'Accept that digital systems are black boxes and wait for the problem to resolve itself.', isCorrect: false, feedback: 'Passive resignation violates core problem-solving requirements.', scores: { ProblemSolving: -15 } }
        ]
      },
      {
        id: 'q_sys_d2',
        text: 'What is the most effective problem-solving bypass while recovery operations take place?',
        options: [
          { id: 'q_sd2_a', text: 'Bypass the automated batch engine by inputting the payment manually via the Premium Real-Time Gross Settlement (RTGS) channel.', isCorrect: true, feedback: 'Genius! Direct, high-priority manual entry clears client blocks instantly.', scores: { ProblemSolving: 15, ServiceRecovery: 12 } },
          { id: 'q_sd2_b', text: 'Tell Hassan to submit a new digital transfer request using his mobile application.', isCorrect: false, feedback: 'Duplicate entries risk dual debits and compound irritation, especially during downtime.', scores: { ServiceRecovery: -10, ProblemSolving: -5 } },
          { id: 'q_sd2_c', text: 'Advise Hassan to wait for the next scheduled automated batch run, which occurs in 24 hours.', isCorrect: false, feedback: 'Forcing a business client with cargo contract deadlines to wait another 24 hours fails customer care.', scores: { CustomerFocus: -15, ProblemSolving: -5 } }
        ]
      }
    ]
  },
  {
    id: 'compliance_hold',
    title: 'Compliance Verification Safeguard Hold',
    description: 'The Central Anti-Money Laundering (AML) system triggered a hold because the payee name matches a generic restricted list.',
    internalNotes: 'The recipient vendor company is named "Crown Enterprises Limited", which triggered warning registers in foreign asset control databases.',
    questions: [
      {
        id: 'q_comp_h1',
        text: 'What step confirms whether this compliance flag is a real sanction match or a false positive?',
        options: [
          { id: 'q_ch1_a', text: 'Correlate the company registration ID and SWIFT details with the official Office of Foreign Assets Control (OFAC) data files.', isCorrect: true, feedback: 'Spot on! High-precision data audit separates false matches from real regulatory risks.', scores: { ProblemSolving: 15, CustomerFocus: 5 } },
          { id: 'q_ch1_b', text: 'Take Hassan’s verbal statement that his vendors are ethical and clear the transaction immediately.', isCorrect: false, feedback: 'Verbal statements cannot override legal AML regulations, and could trigger massive penalties.', scores: { ProblemSolving: -15, Leadership: -10 } },
          { id: 'q_ch1_c', text: 'Request a full, audited forensic balance sheet of the recipient vendor before taking action.', isCorrect: false, feedback: 'Demanding massive external corporate audits on a foreign supplier is a heavy obstacle to immediate service.', scores: { ProblemSolving: -5, CustomerFocus: -10 } }
        ]
      },
      {
        id: 'q_comp_h2',
        text: 'How should you escalate the false positive clearing process?',
        options: [
          { id: 'q_ch2_a', text: 'Draft a compliance override brief displaying verified entity data, and request the Chief Compliance Officer for urgent release.', isCorrect: true, feedback: 'Superb. Preparing precise data-driven override briefs gets direct, rapid results from compliance.', scores: { ProblemSolving: 15, ServiceRecovery: 15 } },
          { id: 'q_ch2_b', text: 'Tell Hassan he must write to compliance officers at the central head office himself.', isCorrect: false, feedback: 'Shifting the regulatory clarification workload to premium customers is a severe service failure.', scores: { CustomerFocus: -15, ServiceRecovery: -10 } },
          { id: 'q_ch2_c', text: 'Advise him to cancel the transaction and try transfer via a cash agency like Western Union.', isCorrect: false, feedback: 'Telling a wealth tier client to move wire transactions out of the bank is an absolute business loss.', scores: { CustomerFocus: -20, ProblemSolving: -10 } }
        ]
      }
    ]
  },
  {
    id: 'swift_delay',
    title: 'Intermediary SWIFT Routing Delay',
    description: 'Our standard European intermediary bank has rejected the routing route due to changed regional clearing codes.',
    internalNotes: 'The SWIFT network reported a routing rejection code (E-502). The bank did not automatically configure the alternative correspondent routing path.',
    questions: [
      {
        id: 'q_swift_d1',
        text: 'How can the branch manager accurately verify where the routing failed?',
        options: [
          { id: 'q_sw1_a', text: 'Retrieve the SWIFT Message Log (MT103) transaction record and inspect field 56a (Intermediary Bank) for rejection details.', isCorrect: true, feedback: 'Correct! Reading the MT103 log is the standard way to verify international wire status.', scores: { ProblemSolving: 25 } },
          { id: 'q_sw1_b', text: 'Contact the local phone network operator to verify if the bank internet files are operational.', isCorrect: false, feedback: 'Telephone carrier checks are irrelevant for SWIFT routing code rejections.', scores: { ProblemSolving: -5 } },
          { id: 'q_sw1_c', text: 'Request the customer to call the Swiss clearing agency directly to trace physical messages.', isCorrect: false, feedback: 'An end user cannot contact inter-bank central clearers. Safe and professional navigation is our job.', scores: { ProblemSolving: -15, CustomerFocus: -10 } }
        ]
      },
      {
        id: 'q_swift_d2',
        text: 'How do you bypass this routing roadblock immediately?',
        options: [
          { id: 'q_sw2_a', text: 'Reroute the funds manually through an alternative US dollar correspondent bank channel under high-priority sweep status.', isCorrect: true, feedback: 'Brilliant. Changing SWIFT routes in real time is the hallmark of elite corporate banking.', scores: { ProblemSolving: 15, ServiceRecovery: 12 } },
          { id: 'q_sw2_b', text: 'Ask the customer to file a brand-new digital request and pay the network transaction charges again.', isCorrect: false, feedback: 'Charging the client extra fees for our correspondent bank breakdown destroys the relationship.', scores: { ProblemSolving: -10, CustomerFocus: -15 } },
          { id: 'q_sw2_c', text: 'Wait for the intermediate clearing house in Tokyo to reset their communication registers over the weekend.', isCorrect: false, feedback: 'Waiting for automatic resets is a passive stance that fails Hassan’s contract deadline.', scores: { ServiceRecovery: -10, ProblemSolving: -5 } }
        ]
      }
    ]
  },
  {
    id: 'incorrect_beneficiary',
    title: 'Incorrect Beneficiary Information Match',
    description: 'The transferee’s beneficiary bank returned the wire due to a missing transit routing branch sub-code.',
    internalNotes: 'The recipient provided a routing number for the main branch, but the local region requires a specific settlement routing identifier.',
    questions: [
      {
        id: 'q_ib_1',
        text: 'Which step identifies the matching error between bank databases?',
        options: [
          { id: 'q_ib1_a', text: 'Verify the recipient bank BIC code in the global financial institution master registry is synchronized with the client’s form.', isCorrect: true, feedback: 'Excellent! Checking global routing lists ensures full, professional problem audit.', scores: { ProblemSolving: 15, CustomerFocus: 5 } },
          { id: 'q_ib1_b', text: 'Conclude that the transfer agent must be typing random letters in the ledger and replace the keyboard.', isCorrect: false, feedback: 'Attributing systematic routing blocks to raw typing or hardware failures is absurd.', scores: { ProblemSolving: -10 } },
          { id: 'q_ib1_c', text: 'Assume the recipient’s bank is closed and suggest trying again next calendar quarter.', isCorrect: false, feedback: 'Suggesting a quarter-long delay for a critical business deal represents utter operational failure.', scores: { CustomerFocus: -15, ProblemSolving: -15 } }
        ]
      },
      {
        id: 'q_ib_2',
        text: 'What strategy resolves the customer transit gap immediately?',
        options: [
          { id: 'q_ib2_a', text: 'Re-authenticate the branch transit sub-code with your settlement team, correct the field, and transmit with waived fees.', isCorrect: true, feedback: 'Splendid outcome! Repairing the routing details internally and waiving fee burdens secures loyalty.', scores: { ProblemSolving: 15, ServiceRecovery: 15 } },
          { id: 'q_ib2_b', text: 'Instruct Hassan to wire funds to another account with a simpler routing code directory.', isCorrect: false, feedback: 'The customer’s supplier is the entity dictating destination accounts. Telling him to change supplier is highly amateur.', scores: { ServiceRecovery: -10, ProblemSolving: -8 } },
          { id: 'q_ib2_c', text: 'Tell the customer to send cash internally using a check which will clear in five working days.', isCorrect: false, feedback: 'Paper clearance delays further damage time-sensitive commercial deals.', scores: { ProblemSolving: -5, CustomerFocus: -10 } }
        ]
      }
    ]
  },
  {
    id: 'operational_processing_error',
    title: 'Operational Processing Hold',
    description: 'The international processing desk flagged Hassan’s account signature image file as unreadable on current mainframe servers.',
    internalNotes: 'Our database holds standard scanned images from 2012. System upgrades have rendered older high-compression formats corrupted.',
    questions: [
      {
        id: 'q_ope_1',
        text: 'How should you investigate the unreadable signature issue?',
        options: [
          { id: 'q_op1_a', text: 'Query the terminal asset register of archives directly to retrieve his legacy signature scans from safety deposit contracts.', isCorrect: true, feedback: 'Excellent analytical work! Accessing physical legacy contracts bypasses the corrupted digital cache.', scores: { ProblemSolving: 25 } },
          { id: 'q_op1_b', text: 'Insist that Hassan must sign a blank paper fifty times in the lobby so you can scan it again.', isCorrect: false, feedback: 'Forcing a premium client to execute fifty signatures in the lobby feels highly punitive and ridiculous.', scores: { CustomerFocus: -15, Communication: -5 } },
          { id: 'q_op1_c', text: 'Delete his previous signature files and register standard dummy data in database rows.', isCorrect: false, feedback: 'Using dummy data for high-net-worth signatures violates fundamental security and audit compliance standards.', scores: { ProblemSolving: -20, Leadership: -15 } }
        ]
      },
      {
        id: 'q_ope_2',
        text: 'How will you bypass this image storage restriction today?',
        options: [
          { id: 'q_op2_a', text: 'Witness Hassan’s signature in your office, scan his updated biometric passport, update core records, and approve the wire.', isCorrect: true, feedback: 'Fantastic! Merging legal identity verification with instant data updates resolves the immediate and future blocks.', scores: { ProblemSolving: 15, ServiceRecovery: 15 } },
          { id: 'q_op2_b', text: 'Advise him that he cannot make any wire transfers at this branch until central IT runs database sweeps next month.', isCorrect: false, feedback: 'Telling a major depositor they cannot execute wire transfers for weeks driving major capital departure.', scores: { CustomerFocus: -22, ServiceRecovery: -12 } },
          { id: 'q_op2_c', text: 'Authorize the check blindly under your credentials without confirming identity signatures.', isCorrect: false, feedback: 'Blind authorization of unverified transfers exposes the bank to intense fraud risks and audit penalties.', scores: { ProblemSolving: -15, Leadership: -10 } }
        ]
      }
    ]
  },
  {
    id: 'customer_form_error',
    title: 'Customer Form Input Inconsistency',
    description: 'Hassan wrote the bank name correctly, but the transferee IBAN lacked the necessary leading sovereign country initials.',
    internalNotes: 'Fatima received and validated the form without checking the exact character string structure, which was bound for instant rejection.',
    questions: [
      {
        id: 'q_cfe_1',
        text: 'How can you identify the exact character omission in the payment record?',
        options: [
          { id: 'q_cf1_a', text: 'Run the entered transfer IBAN through an official SWIFT character check tool to verify string parity.', isCorrect: true, feedback: 'Superb! Electronic validator tools find string discrepancies instantly, proving the failure point.', scores: { ProblemSolving: 15, Communication: 10 } },
          { id: 'q_cf1_b', text: 'Guess the initial characters based on alphabetical order.', isCorrect: false, feedback: 'Guessing character strings in international payments commits terminal transactional destruction.', scores: { ProblemSolving: -15 } },
          { id: 'q_cf1_c', text: 'File a complaint with the central clearing house claiming they rejected a valid wire.', isCorrect: false, feedback: 'Blaming the clearing house for an inherently invalid IBAN string is highly unprofessional.', scores: { ProblemSolving: -10 } }
        ]
      },
      {
        id: 'q_cfe_2',
        text: 'How can you proceed to clear this payment while maintaining excellent relationship metrics?',
        options: [
          { id: 'q_cf2_a', text: 'Politely inform Hassan of the minor omission, check the correct IBAN string online together, and expedite terminal processing.', isCorrect: true, feedback: 'Superb. Helping the client correct his mistake while taking complete charge of the swift approval is ideal service recovery.', scores: { ProblemSolving: 15, ServiceRecovery: 15, Communication: 10 } },
          { id: 'q_cf2_b', text: 'Tell Hassan he failed basic input formatting and hand him an educational pamphlet on international banking terminology.', isCorrect: false, feedback: 'Condescendingly presenting an educational pamphlet on a minor mistake is highly offensive and arrogant.', scores: { CustomerFocus: -20, Communication: -15 } },
          { id: 'q_cf2_c', text: 'Refuse the transaction outright and tell him to arrange the payment with other banking institutions.', isCorrect: false, feedback: 'Expelling a high-value customer because of a small typo on a form shows zero customer focus.', scores: { CustomerFocus: -25, ServiceRecovery: -15 } }
        ]
      }
    ]
  }
];

// Let's define 8 Escalation Events for Stage 3 (select 2 randomly)
export const escalationEvents: EscalationEvent[] = [
  {
    id: 'esc_close_acct',
    title: 'Hassan Threatens Account Closure',
    description: 'Hassan gets extremely frustrated and threatens to close his commercial accounts, pulling millions out of the branch.',
    hassanDialogue: 'If this transaction is not confirmed settled in my vendor bank within the next hour, I will close all my corporate deposits, commercial credit lines, and personal accounts with this branch! I will pull every single penny!',
    options: [
      {
        id: 'opt_close_empathy',
        text: 'Firmly state how highly valued his 12-year relation is, explain that closing his profiles immediately is mathematically simple but will lock existing cargo deposits, and ask for 30 minutes to deliver verified solutions.',
        feedback: 'Superb! Balancing professional composure with concrete logic and emotional validation is incredibly effective.',
        scores: { EmotionalIntelligence: 15, Communication: 15, CustomerFocus: 10 }
      },
      {
        id: 'opt_close_compliant',
        text: 'Tell him that closing accounts requires a 30-day notice period, corporate tax verification papers, and custom closure charges.',
        feedback: 'A highly defensive threat in response to a customer threat. Demanding 30-day notice during a crisis is a disaster.',
        scores: { EmotionalIntelligence: -10, Communication: -5, CustomerFocus: -15 }
      },
      {
        id: 'opt_close_passive',
        text: 'Say "That is your absolute right as a consumer, and I will hand you the account closure form immediately if that is what you prefer."',
        feedback: 'Total capitulation. Shrugging off the loss of a major depositor without trying to solve their problem is terrible.',
        scores: { CustomerFocus: -25, ServiceRecovery: -15, Leadership: -10 }
      }
    ]
  },
  {
    id: 'esc_demand_cash',
    title: 'Hassan Demands Immediate Financial Compensation',
    description: 'Hassan demands that the bank reimburse him $2,000 in fee credits or physical cash credits to make up for his lost cargo reservation contract.',
    hassanDialogue: 'My commercial booking is expiring! I demand that this branch credit my account $2,000 right now for transaction delay penalties! Your operational error has cost me heavy money!',
    options: [
      {
        id: 'opt_comp_recovery',
        text: 'Explain that you cannot authorize raw cash advances without audits, but offer to reverse all monthly transaction service charges and waive foreign transfer fee tariffs for the next year.',
        feedback: 'Perfect positioning. Directing negotiation towards high-value waiver concessions instead of raw cash maintains regulatory compliance while showing immense recovery effort.',
        scores: { ProblemSolving: 15, ServiceRecovery: 15, Communication: 10 }
      },
      {
        id: 'opt_comp_cold',
        text: 'Inform him that legal subclauses in the bank account contract explicitly exempt the bank from any indirect commercial losses or cargo damages.',
        feedback: 'Waving legal contracts in a crisis shuts down the conversation and permanently destroys the relationship.',
        scores: { EmotionalIntelligence: -10, Communication: -10, CustomerFocus: -15 }
      },
      {
        id: 'opt_comp_easy',
        text: 'Tell him you will talk to the IT assistant to see if they can slip custom deposits into his corporate checking ledger.',
        feedback: 'Falsifying or sneaking transactions into checking accounts is highly illegal and breaches regulatory laws.',
        scores: { ProblemSolving: -20, Leadership: -15, ServiceRecovery: -10 }
      }
    ]
  },
  {
    id: 'esc_regional_head',
    title: 'Hassan Demands to Speak to the Regional Head',
    description: 'Hassan demands your immediate superior’s direct mobile number to file an escalation team review.',
    hassanDialogue: 'I know your Regional Director, Tariq Malik, personally! Give me his cell phone number this instant. I will have him audit this branch team’s competence directly!',
    options: [
      {
        id: 'opt_reg_assertive',
        text: 'Acknowledge his connection with Director Malik, but state that as the Branch Manager, you have the direct authority and resources to resolve this issue right here, right now.',
        feedback: 'Brilliant display of professional composure. Asserting operational command while validating relationships prevents unnecessary corporate escalation.',
        scores: { Leadership: 15, EmotionalIntelligence: 15, Communication: 10 }
      },
      {
        id: 'opt_reg_timid',
        text: 'Apologise profusely and immediately write the Regional Director’s personal cell number on a piece of paper for him.',
        feedback: 'Surrendering your authority and sharing personal employee contacts displays a complete lack of leadership and distress under pressure.',
        scores: { Leadership: -15, EmotionalIntelligence: -10, CustomerFocus: -5 }
      },
      {
        id: 'opt_reg_defiant',
        text: 'State that Director Malik is out of the country and will not care about minor transaction delays on single transfers.',
        feedback: 'Trivializing the client’s concern by speaking on behalf of senior leaders is disrespectful and risky.',
        scores: { Communication: -15, EmotionalIntelligence: -15, CustomerFocus: -10 }
      }
    ]
  },
  {
    id: 'esc_competitor_bank',
    title: 'Hassan Compares the Bank with Apex Competitor',
    description: 'Hassan mocks your operational flow and claims Apex Bank has offered him automated instant clearing status.',
    hassanDialogue: 'Apex Bank has been begging for my corporate ledger! Their manager told me their Wealth Suite handles same-day clearing instantly with zero delays! Why am I even dealing with your slow systems?',
    options: [
      {
        id: 'opt_comp_focus',
        text: 'Acknowledge Apex’s solid reputation, but emphasize that your branch is committed to delivering bespoke solutions and that you will personally oversee his accounts to prevent any future delays.',
        feedback: 'Excellent. High professionalism. Never badmouth competitors; instead, pitch your personal relationship advocacy as a unique benefit.',
        scores: { CustomerFocus: 15, Communication: 15, ServiceRecovery: 10 }
      },
      {
        id: 'opt_comp_defensive',
        text: 'State that Apex has been fined millions for compliance breaches and suggest they only approve transactions fast because they bypass anti-money laundering checks.',
        feedback: 'Slandering a competitor makes the bank look desperate, deeply defensive, and highly unprofessional.',
        scores: { Communication: -15, CustomerFocus: -10, EmotionalIntelligence: -10 }
      },
      {
        id: 'opt_comp_defeatist',
        text: 'Say "If Apex is truly that fast, maybe you should have moved your wealth accounts there months ago."',
        feedback: 'A shocking statement that directly encourages a premium client to leave your bank.',
        scores: { CustomerFocus: -30, Leadership: -20, ServiceRecovery: -15 }
      }
    ]
  },
  {
    id: 'esc_video_record',
    title: 'Hassan Records Video in the Premium Lounge',
    description: 'Hassan pulls out his smartphone and begins recording video in the lobby to document "poor banking infrastructure."',
    hassanDialogue: 'I am taking a video right now! Look at this, people—the Branch Manager is stalling my emergency business wire while my company cargo contract active expires!',
    options: [
      {
        id: 'opt_vid_empathy',
        text: 'Keep your tone voice low and polite, remind him that banking privacy laws prohibit tracking other customers’ data on camera, and request him to step inside your office to finalize the wire.',
        feedback: 'Superb! Handling digital recording requires immense composure, referencing strict privacy concerns calmly to secure visual privacy.',
        scores: { EmotionalIntelligence: 15, Communication: 15, Leadership: 15 }
      },
      {
        id: 'opt_vid_angry',
        text: 'Call branch security guards to seize his mobile phone and delete any recorded footage by force.',
        feedback: 'Absolute escalation. Forceful seizure of a premium customer’s phone will create a public relations catastrophe.',
        scores: { EmotionalIntelligence: -25, Leadership: -15, Communication: -15 }
      },
      {
        id: 'opt_vid_shun',
        text: 'Cover your face with folder files, turn your back, and walk away until he stops recording.',
        feedback: 'Fleeing the situation and hiding displays complete weakness under pressure and invites further public ridicule.',
        scores: { Leadership: -20, Communication: -10, CustomerFocus: -10 }
      }
    ]
  },
  {
    id: 'esc_social_media',
    title: 'Hassan Threatens Virulent Social Media Outcry',
    description: 'Hassan threats to tweet the live operational gridlock to his 100,000 business industry followers online.',
    hassanDialogue: 'I have 100,000 professional followers on social media. I am writing a post about your bank’s complete failure to handle corporate transactions. Your reputation will suffer immense damage!',
    options: [
      {
        id: 'opt_soc_empathy',
        text: 'Acknowledge his digital reach, explain that negative public PR will definitely impact branch image but won’t clear files faster, and offer to resolve the error under direct observation.',
        feedback: 'Excellent. Grounding negotiations in practical, cooperative realities defuses public relations pressure without showing panic.',
        scores: { EmotionalIntelligence: 15, Communication: 15, CustomerFocus: 10 }
      },
      {
        id: 'opt_soc_scared',
        text: 'Beg him not to publish posts, claiming that a single public relations scandal could cost you and Fatima your banking positions.',
        feedback: 'Pleading for personal job safety sounds highly vulnerable and unprofessional, making the bank look fragile under pressure.',
        scores: { Leadership: -15, Communication: -10, EmotionalIntelligence: -10 }
      },
      {
        id: 'opt_soc_dismissive',
        text: 'Tell him that corporate litigation lawyers track public comments and the bank will sue him for defamation if he posts.',
        feedback: 'Threatening a long-term premium customer with legal action is the ultimate relationship killer.',
        scores: { CustomerFocus: -25, ServiceRecovery: -15, Communication: -15 }
      }
    ]
  },
  {
    id: 'esc_refuse_exp',
    title: 'Hassan Refuses to Listen to Explanations',
    description: 'Hassan snaps and tells you he does not want to hear any technical "excuses" or details about SWIFT or operations.',
    hassanDialogue: 'I do not care about your database updates, wire sweeps, or compliance holds! Stop giving me excuses and technical jargon! Just tell me if my cargo broker is getting his funds or not!',
    options: [
      {
        id: 'opt_ref_empathy',
        text: 'Cease all internal technical explanations. Give a direct yes/no confirmation that the funds are cleared via manual override, and show him the tracking receipt.',
        feedback: 'Superb! Recognizing when a customer is overwhelmed and switching to simplified, action-oriented communication is highly empathetic.',
        scores: { EmotionalIntelligence: 15, Communication: 15, CustomerFocus: 15 }
      },
      {
        id: 'opt_ref_insist',
        text: 'Force him to sit and listen as you explain the structural routing system of SWIFT correspondent banking in detail.',
        feedback: 'Ignoring structural customer cues and forcing technical details on a highly upset buyer increases friction.',
        scores: { EmotionalIntelligence: -10, Communication: -5, CustomerFocus: -10 }
      },
      {
        id: 'opt_ref_angry',
        text: 'Tell him that if he refuses to understand standard corporate processes, you cannot help him.',
        feedback: 'Hostile withdrawal. Showing impatience to an upset client ends any chance of a successful service recovery.',
        scores: { EmotionalIntelligence: -15, CustomerFocus: -15, ServiceRecovery: -10 }
      }
    ]
  },
  {
    id: 'esc_imp_res',
    title: 'Hassan Demands Immediate Wire Approval',
    description: 'Hassan bangs on your desk and demands that you click "Approve" on your computer terminal right now without any further audits.',
    hassanDialogue: 'You are the Branch Manager! You have the system access! Click the approve button on your computer screen right now, and let me see the confirmation! Stop wasting time!',
    options: [
      {
        id: 'opt_imp_prof',
        text: 'Calmly state that bank security requires a dual-authorization sweep to prevent asset loss, but assure him you are actively on the terminal completing the final manual routing steps.',
        feedback: 'Excellent. Outlining essential risk safeguards while demonstrating fast manual action protects regulatory integrity.',
        scores: { Leadership: 15, ProblemSolving: 15, Communication: 10 }
      },
      {
        id: 'opt_imp_panic',
        text: 'Panic and override the system safeguards immediately, skipping standard name verification checks to satisfy him.',
        feedback: 'Violating corporate risk compliance rules under customer pressure is highly dangerous and could lead to major regulatory penalties.',
        scores: { Leadership: -20, ProblemSolving: -15, ServiceRecovery: -10 }
      },
      {
        id: 'opt_imp_sarcastic',
        text: 'Say "If it were that easy to move $120,000 with one click, anyone could walk in here and empty your accounts."',
        feedback: 'Sarcastic retorts severely break customer trust during critical escalations.',
        scores: { Communication: -15, EmotionalIntelligence: -15, CustomerFocus: -5 }
      }
    ]
  }
];

// Let's define 6 Leadership Situations for Stage 4 (select 1 randomly)
export const leadershipSituations: LeadershipSituation[] = [
  {
    id: 'lead_genuine_mistake',
    title: 'Fatima Made a Genuine Processing Slip',
    description: 'Fatima is visibly shaking. She admits she pasted the wrong transfer transit sub-code in the system ledger because she was rushing.',
    fatimaDialogue: 'Manager, I am so sorry... I was typing fast because the queue was long, and I pasted the incorrect transit code. It is totally my fault. Hassan’s transaction is delayed because of me. Am I going to get fired?',
    options: [
      {
        id: 'lead_opt_coach',
        text: 'Reassure her that honest mistakes are learning milestones, coordinate with her to complete the manual override, and outline a custom dual-check habit for the future.',
        feedback: 'Superb coaching stance! Prioritizing error resolution while providing emotional safety and guidance develops high-potential employees.',
        scores: { Leadership: 15, EmotionalIntelligence: 15, CustomerFocus: 10 }
      },
      {
        id: 'lead_opt_clinical',
        text: 'Tell her that mistakes in a corporate banking ecosystem are unacceptable and that she will receive a formal warning letter in her performance file.',
        feedback: 'Punishing honest clerical slips creates intense anxiety and destroys employee confidence.',
        scores: { Leadership: -10, EmotionalIntelligence: -10, ServiceRecovery: 5 }
      },
      {
        id: 'lead_opt_minimize',
        text: 'Shrug her apology off, say "Do not worry about it, clients like Hassan complain all day anyway," and bypass learning habits.',
        feedback: 'Dismissing the error teaches junior staff to tolerate operational slips, which corrupts service standards.',
        scores: { Leadership: -15, CustomerFocus: -10, ServiceRecovery: -5 }
      }
    ]
  },
  {
    id: 'lead_correct_procedure',
    title: 'Fatima Followed Strict Protection Procedures Correctly',
    description: 'Fatima explains that she held the wire because the beneficiary bank had a security warning. She acted strictly according to bank policy.',
    fatimaDialogue: 'Manager, Hassan is furious with me, but his recipient bank details flagged a security alert in our database. I held the wire for compliance review, just like the handbook says! He yelled at me, but I was just protecting his money!',
    options: [
      {
        id: 'lead_cp_defend',
        text: 'Highly commend her professional discipline. Keep her secure, and reassure her you will explain the regulatory safety hold to Hassan with complete branch manager authority.',
        feedback: 'Magnificent support! Standing behind your staff when they enforce security policies ensures high compliance discipline and trust.',
        scores: { Leadership: 15, EmotionalIntelligence: 15, CustomerFocus: 10 }
      },
      {
        id: 'lead_cp_unfair',
        text: 'Tell her that policy must be set aside for highly valuable premium clients, and that she should have cleared it instantly.',
        feedback: 'Forcing staff to violate security compliance is a dangerous practice that can lead to major audit issues.',
        scores: { Leadership: -15, ProblemSolving: -10, CustomerFocus: -5 }
      },
      {
        id: 'lead_cp_neutral',
        text: 'Tell her to go on her lunch break early so you do not have to deal with her compliance questions right now.',
        feedback: 'Avoiding active employee guidance during a critical client crisis leaves her feeling abandoned.',
        scores: { Leadership: -10, EmotionalIntelligence: -10 }
      }
    ]
  },
  {
    id: 'lead_missed_followup',
    title: 'Fatima Missed Customer Progress Follow-up',
    description: 'Hassan is upset because Fatima promised to call him with status updates at 9 AM but completely forgot, leaving him in the dark.',
    fatimaDialogue: 'I promised to call Hassan Raza first thing in the morning when the ledger opened, but the other counters got slammed and I completely forgot. I feel terrible!',
    options: [
      {
        id: 'lead_mf_coach',
        text: 'Explain that proactive communication is the key to managing customer delays, help her set up calendar triggers for VIP clients, and have her join you in apologizing to him.',
        feedback: 'Masterful! Integrating practical scheduling habits with shared relationship accountability builds highly reliable service skills.',
        scores: { Leadership: 15, Communication: 15, ServiceRecovery: 10 }
      },
      {
        id: 'lead_mf_blame',
        text: 'Reprimand her for laziness and tell her that his anger is entirely her fault.',
        feedback: 'Blaming staff without providing constructive tools or professional guidance is destructive and toxic.',
        scores: { Leadership: -15, EmotionalIntelligence: -15, Communication: -5 }
      },
      {
        id: 'lead_mf_dismiss',
        text: 'Tell her that missed follow-ups are no big deal, and that wealth level clients are too busy to remember phone calls anyway.',
        feedback: 'Dismissing basic relationship discipline breeds complacency and undercuts your branch standards.',
        scores: { Leadership: -10, CustomerFocus: -10, Communication: -10 }
      }
    ]
  },
  {
    id: 'lead_late_escalation',
    title: 'Fatima Delayed Escalating the Crisis',
    description: 'Fatima noticed the transaction rejection code at 8 AM but delayed pulling you in until Hassan showed up in person at noon.',
    fatimaDialogue: 'I saw the SWIFT rejection early this morning, but I was scared of bothering you. I thought I could figure it out myself, but then Hassan came in yelling. I should have come to you sooner...',
    options: [
      {
        id: 'lead_le_coach',
        text: 'Validate her desire to take ownership, coaching her to differentiate between slow standard errors and high-value VIP blocks that require instant escalation.',
        feedback: 'Superb leadership. Helping staff identify when to escalate high-risk issues empowers them while protecting branch safety.',
        scores: { Leadership: 15, ProblemSolving: 15, EmotionalIntelligence: 10 }
      },
      {
        id: 'lead_le_harsh',
        text: 'Criticize her for withholding information, stating that her lack of transparency has severely damaged the bank’s major commercial accounts.',
        feedback: 'Harsh criticism without constructive coaching makes employees fearful, leading to even less transparency in the future.',
        scores: { Leadership: -12, EmotionalIntelligence: -10, Communication: -5 }
      },
      {
        id: 'lead_le_passive',
        text: 'Tell her that next time she should bypass you entirely and file an digital ticket with central IT.',
        feedback: 'Weak coaching. Relinquishing local coaching oversight and passing the burden to remote support departments fails to grow her skills.',
        scores: { Leadership: -15, ProblemSolving: -10 }
      }
    ]
  },
  {
    id: 'lead_lacks_confidence',
    title: 'Fatima Lacks Customer Service Confidence',
    description: 'Fatima says she gets extremely anxious dealing with demanding, wealthy clients and feels unsuited for front desk work.',
    fatimaDialogue: 'Manager, when clients like Hassan get loud, my heart races and I freeze. I do not think I have the confidence or skills to handle premium desks. Maybe I should resign...',
    options: [
      {
        id: 'lead_lc_coach',
        text: 'Share how you also struggled with high-pressure situations early on, offer to roleplay high-tension scenarios with her, and temporarily buddy her with a senior officer.',
        feedback: 'Elite guidance! Sharing personal growth milestones and offering concrete training structures turns anxiety into direct loyalty.',
        scores: { Leadership: 15, EmotionalIntelligence: 15, Communication: 10 }
      },
      {
        id: 'lead_lc_firm',
        text: 'Tell her that the banking industry is naturally fast-paced and she needs to toughen up or she will never build a successful career.',
        feedback: 'Telling an anxious employee to simply "toughen up" shows zero empathy and will likely cause them to resign immediately.',
        scores: { Leadership: -10, EmotionalIntelligence: -15, Communication: -5 }
      },
      {
        id: 'lead_lc_passive',
        text: 'Agree that customer service is tough and suggest she look for quiet back-office clearance positions elsewhere.',
        feedback: 'Giving up on an employee’s growth potential at the first sign of struggle is a failure of active staff development.',
        scores: { Leadership: -15, EmotionalIntelligence: -10, ProblemSolving: -5 }
      }
    ]
  },
  {
    id: 'lead_employee_emotional',
    title: 'Fatima Becomes Visibly Emotional',
    description: 'Fatima burst into tears due to the intense pressure and Hassan’s harsh public language in the lobby.',
    fatimaDialogue: 'He called me incompetent in front of everyone... I worked so hard to prepare his files correctly, but he was so cruel! I can’t stop crying...',
    options: [
      {
        id: 'lead_ee_coach',
        text: 'Provide her with water and a quiet space to collect herself, validate her feelings, and assure her you will handle Hassan firmly and protect her professional dignity.',
        feedback: 'Incredible emotional intelligence! Supporting your team’s well-being and standing up against client harassment is key to high-morale leadership.',
        scores: { Leadership: 15, EmotionalIntelligence: 20, Communication: 10 }
      },
      {
        id: 'lead_ee_cold',
        text: 'Tell her to wipe her tears quickly because crying in the back office looks unprofessional and we have other customers waiting.',
        feedback: 'Cold compliance demands fail basic human empathy and destroy employee trust.',
        scores: { Leadership: -15, EmotionalIntelligence: -20, Communication: -10 }
      },
      {
        id: 'lead_ee_avoid',
        text: 'Pretend you didn\'t see her crying and start reviewing database spreadsheets in silence to avoid the emotional situation.',
        feedback: 'Ignoring structural staff distress during a crisis demonstrates passive evasion and weak leadership.',
        scores: { Leadership: -10, EmotionalIntelligence: -12 }
      }
    ]
  }
];

// Let's define the 9 Service Recovery Options for Stage 5 (players choose multiple)
export const recoveryActions: RecoveryAction[] = [
  {
    id: 'formal_apology',
    name: 'Formal Apology from Leadership',
    description: 'Provide an official, signed letter of apology from the Branch Management and District Director to repair Hassan\'s professional security standing.',
    cost: 5,
    moraleImpact: 5,
    satisfactionImpact: 15,
    scores: { ServiceRecovery: 15, CustomerFocus: 10, Communication: 10 }
  },
  {
    id: 'priority_processing',
    name: 'Priority Real-Time Settlement',
    description: 'Divert systems data vectors to manual real-time electronic transfer sweeps (RTGS/SWIFT priority) with express transaction tracking.',
    cost: 15,
    moraleImpact: 5,
    satisfactionImpact: 20,
    scores: { ServiceRecovery: 20, ProblemSolving: 15, CustomerFocus: 10 }
  },
  {
    id: 'dedicated_ro',
    name: 'Dedicated Private Wealth Manager',
    description: 'Assign a dedicated wealth officer to personally manage, track, and clear all of Hassan’s future corporate accounts and transfers.',
    cost: 20,
    moraleImpact: -5,
    satisfactionImpact: 25,
    scores: { ServiceRecovery: 15, CustomerFocus: 20, Leadership: 10 }
  },
  {
    id: 'review_meeting',
    name: 'Relationship Review Executive Lunch',
    description: 'Host an exclusive corporate review lunch with the Branch Manager and District Credit Lead to align future credit portfolios.',
    cost: 15,
    moraleImpact: 5,
    satisfactionImpact: 15,
    scores: { ServiceRecovery: 10, CustomerFocus: 15, Communication: 15 }
  },
  // {
  //   id: 'followup_call',
  //   name: '24-Hour System Follow-up Hotline',
  //   description: 'Establish a personal hotline check-in routine where the Branch Manager calls Hassan Raza directly once a week for portfolio reviews.',
  //   cost: 10,
  //   moraleImpact: -10, // staff works harder
  //   satisfactionImpact: 15,
  //   scores: { ServiceRecovery: 10, CustomerFocus: 15, Communication: 10 }
  // },
  // {
  //   id: 'fee_reversal',
  //   name: 'Complete Account Tariff Fee Reversal',
  //   description: 'Reverse all monthly commercial trade tariffs and waive card service charges for the next 12 billing cycles.',
  //   cost: 25,
  //   moraleImpact: 10, // customers are happier, less pressure on staff
  //   satisfactionImpact: 20,
  //   scores: { ServiceRecovery: 18, ProblemSolving: 10, CustomerFocus: 15 }
  // },
  // {
  //   id: 'personal_plan',
  //   name: 'Bespoke Corporate Service Protocol',
  //   description: 'Design and deploy custom business clearance workflows to ensure same-day waivers for all his international transactions.',
  //   cost: 15,
  //   moraleImpact: -5, // custom workflow is complex for team
  //   satisfactionImpact: 15,
  //   scores: { ServiceRecovery: 15, ProblemSolving: 15, CustomerFocus: 10 }
  // },
  // {
  //   id: 'senior_escalation',
  //   name: 'Senior Executive Engagement Brief',
  //   description: 'Escalate his status portfolio to the Managing Director of Wealth Services to provide exclusive access to corporate board benefits.',
  //   cost: 30,
  //   moraleImpact: -5,
  //   satisfactionImpact: 20,
  //   scores: { ServiceRecovery: 12, CustomerFocus: 15, Leadership: 15 }
  // },
  // {
  //   id: 'daily_updates',
  //   name: 'Daily Automated Progress Logs',
  //   description: 'Launch real-time digital message logs that transmit currency clearing snapshots directly to Hassan\'s private mobile phone.',
  //   cost: 10,
  //   moraleImpact: -5,
  //   satisfactionImpact: 10,
  //   scores: { ServiceRecovery: 10, ProblemSolving: 10, Communication: 15 }
  // }
];

// Let's define the 9 Dynamic Events
export const dynamicEvents: DynamicEvent[] = [
  {
    id: 'vip_escalation',
    title: 'VIP Lounge Crowd Crisis',
    description: 'Two other premium business clients in the lounge notice Hassan’s loud complaints and start demanding reviews of their own transactions.',
    triggerStage: 1,
    options: [
      {
        id: 'vip_opt_lounge',
        text: 'Politely request Hassan to step to your private soundproof office to hear his detailed story in comfort, and assign a senior officer to attend to the lounge concerns.',
        feedback: 'Brilliant lobby control! Defusing the crowd by treating Hassan in private restores total calm.',
        scores: { Leadership: 15, EmotionalIntelligence: 15, Communication: 10 },
        moraleImpact: 5,
        satisfactionImpact: 15
      },
      {
        id: 'vip_opt_shout',
        text: 'Shout at the other lobby clients to remain seated and wait for their ticket numbers to flash on the monitor.',
        feedback: 'Disastrous service stance! Raising your voice at premium depositors destroys the branch\'s professional image.',
        scores: { EmotionalIntelligence: -20, Leadership: -15, Communication: -10 },
        moraleImpact: -15,
        satisfactionImpact: -25
      }
    ]
  },
  {
    id: 'system_failure',
    title: 'Branch Terminal Slowdown',
    description: 'Our primary branch internet connection starts lagging, reducing ledger load speeds across counters by 80%.',
    triggerStage: 3,
    options: [
      {
        id: 'sys_opt_backup',
        text: 'Activate the mobile aggregate hotspot backup system and prioritize Hassan’s SWIFT clearing through the executive offline terminal.',
        feedback: 'Incredible action speed! Engaging operational backup solutions displays elite problem-solving.',
        scores: { ProblemSolving: 15, ServiceRecovery: 15, Leadership: 10 },
        moraleImpact: -5,
        satisfactionImpact: 10
      },
      {
        id: 'sys_opt_stall',
        text: 'Tell Hassan to resume waiting in the lounge because modern computers are sluggish today.',
        feedback: 'Stalling an angry customer by blaming software latency triggers intense frustration and breaks trust.',
        scores: { ProblemSolving: -10, ServiceRecovery: -10, CustomerFocus: -15 },
        moraleImpact: -10,
        satisfactionImpact: -20
      }
    ]
  },
  {
    id: 'social_complaint',
    title: 'Social Media Alert',
    description: 'A wealth client in the lobby drafts an online post tagging the branch with the label "Total Operations Collapse."',
    triggerStage: 5,
    options: [
      {
        id: 'soc_opt_direct',
        text: 'Walk over to the client calmly, invite them for coffee, listen to their immediate issue, and resolve it on the spot so they voluntarily update their post.',
        feedback: 'Masterclass in service recovery! Turning public critics into advocates with direct care is exceptional.',
        scores: { CustomerFocus: 15, ServiceRecovery: 15, EmotionalIntelligence: 15 },
        moraleImpact: 5,
        satisfactionImpact: 15
      },
      {
        id: 'soc_opt_deny',
        text: 'Call branch security and state that anyone posting online remarks will have their cards immediately blocked.',
        feedback: 'A shocking abuse of authority. Threatening consumers for posting criticism triggers viral PR disasters.',
        scores: { Leadership: -25, CustomerFocus: -20, ServiceRecovery: -15 },
        moraleImpact: -20,
        satisfactionImpact: -30
      }
    ]
  },
  {
    id: 'regional_manager_call',
    title: 'District Director Phone Call',
    description: 'The District Director reports receiving an urgent notification from Hassan’s business partner, demanding a report.',
    triggerStage: 3,
    options: [
      {
        id: 'reg_opt_prof',
        text: 'Provide a structured 60-second summary explaining the identified root cause, your manual override plan, and the proactive customer retention strategy.',
        feedback: 'Elite professional communication! Presenting factual solutions immediately builds enterprise trust.',
        scores: { Communication: 15, Leadership: 15, ProblemSolving: 10 },
        moraleImpact: 5,
        satisfactionImpact: 10
      },
      {
        id: 'reg_opt_panic',
        text: 'Panic and tell the Director that the customer is crazy, Fatima is incompetent, and you are resigning from your post.',
        feedback: 'A complete leadership breakdown under pressure, displaying low professional competence.',
        scores: { Leadership: -25, EmotionalIntelligence: -20, Communication: -10 },
        moraleImpact: -25,
        satisfactionImpact: -15
      }
    ]
  },
  {
    id: 'employee_error_event',
    title: 'Teller Drawer Balance Discrepancy',
    description: 'An adjacent cash teller reports a discrepancy of $5,000 in their ledger drawer, threatening to stall all lobby sweeps.',
    triggerStage: 1,
    options: [
      {
        id: 'emp_opt_isolate',
        text: 'Instruct the Head Cashier to isolate and audit the teller drawer behind closed doors, while you focus on resolving Hassan\'s priority case.',
        feedback: 'Excellent crisis delegation. Keeping separate operational incidents isolated prevents terminal branch blockages.',
        scores: { Leadership: 15, ProblemSolving: 10, CustomerFocus: 10 },
        moraleImpact: 10,
        satisfactionImpact: 5
      },
      {
        id: 'emp_opt_halt',
        text: 'Halt all customer transactions in the branch, lock the exit doors, and start searching everyone’s bags.',
        feedback: 'Unbelievably extreme and potentially illegal. Violating basic lobby freedom creates panic and ruins trust.',
        scores: { ProblemSolving: -25, Leadership: -20, CustomerFocus: -20 },
        moraleImpact: -30,
        satisfactionImpact: -40
      }
    ]
  },
  {
    id: 'add_cust_complaint',
    title: 'Senior Citizen General Dispute',
    description: 'An elderly customer at the front desk gets confused about their pension account check deposit clearance timeline.',
    triggerStage: 5,
    options: [
      {
        id: 'cust_opt_delegate',
        text: 'Gently introduce the pension client to a junior operations analyst, and direct them to clear the check fee in token of support.',
        feedback: 'Incredibly compassionate leadership! Delegating secondary problems with warm waivers maintains branch dignity.',
        scores: { EmotionalIntelligence: 15, CustomerFocus: 15, Leadership: 10 },
        moraleImpact: 10,
        satisfactionImpact: 15
      },
      {
        id: 'cust_opt_ignore',
        text: 'Tell the elderly citizen they are holding up the VIP queue and should step aside for wealthy customers.',
        feedback: 'Shocking elitist stance. Disrespecting elderly pension depositors destroys the bank\'s core societal ethics.',
        scores: { EmotionalIntelligence: -25, CustomerFocus: -20, Communication: -15 },
        moraleImpact: -15,
        satisfactionImpact: -25
      }
    ]
  },
  {
    id: 'regulatory_service_complaint',
    title: 'Central Bank Compliance Auditor Visit',
    description: 'A regional Central Bank consumer compliance auditor walks in unannounced to audit the branch’s public grievance response ledger.',
    triggerStage: 3,
    options: [
      {
        id: 'reg_audit_opt_open',
        text: 'Welcome the compliance official warmly, provide the official complaint ledger immediately, and explain that you are currently managing an active case study under professional principles.',
        feedback: 'Absolute masterclass. Open transparency and calm documentation adherence are highly valued by compliance auditors.',
        scores: { Leadership: 15, ProblemSolving: 12, Communication: 10 },
        moraleImpact: 10,
        satisfactionImpact: 5
      },
      {
        id: 'reg_audit_opt_hide',
        text: 'Tell the security officers to block the official compliance auditor at the lobby gate and hide the complaint ledger behind your desk files.',
        feedback: 'Hiding regulatory ledgers is a massive compliance offense that leads to structural bank suspension.',
        scores: { Leadership: -30, ProblemSolving: -25, Communication: -15 },
        moraleImpact: -25,
        satisfactionImpact: -20
      }
    ]
  },
  {
    id: 'competitor_bank_mention',
    title: 'Rival Bank Promoter Lobby Visit',
    description: 'A marketing promoter from an aggressive high-growth competitor bank starts hand-out flyers in your branch lobby.',
    triggerStage: 1,
    options: [
      {
        id: 'comp_bank_opt_force',
        text: 'Approach the promoter politely, state that the lobby is reserved for customers, and request them to vacate the space while handing them a corporate brochure.',
        feedback: 'Excellent poise in competitive defense. Polite, assertive security boundaries represent professional leadership.',
        scores: { Leadership: 15, Communication: 12, EmotionalIntelligence: 10 },
        moraleImpact: 5,
        satisfactionImpact: 5
      },
      {
        id: 'comp_bank_opt_fight',
        text: 'Challenge the promoter in a loud shouting match in the center of the lobby, calling their bank a fraud project.',
        feedback: 'Highly toxic behavior that severely damages the brand image. Shouting matches erode professional status.',
        scores: { EmotionalIntelligence: -20, Leadership: -15, Communication: -15 },
        moraleImpact: -15,
        satisfactionImpact: -15
      }
    ]
  },
  {
    id: 'service_level_breach',
    title: 'Correspondent Gateway Breach',
    description: 'The global correspondent server reports a service level agreement timeout on the clearing pipeline.',
    triggerStage: 5,
    options: [
      {
        id: 'sla_opt_override',
        text: 'Acknowledge the timeout warning, switch the settlement flow protocol to the alternate commercial clearing channel, and flag it as priority.',
        feedback: 'Fabulous technology navigation. Changing network pipelines immediately resolves latency for high-net-worth clearings.',
        scores: { ProblemSolving: 15, ServiceRecovery: 15, CustomerFocus: 10 },
        moraleImpact: 5,
        satisfactionImpact: 10
      },
      {
        id: 'sla_opt_panic',
        text: 'Panic and shut down your computer monitor, stating that the clearing engine is broken beyond immediate repair.',
        feedback: 'Helpless panic shuts down service channels and compromises resolution potential.',
        scores: { ProblemSolving: -15, ServiceRecovery: -10, Leadership: -10 },
        moraleImpact: -10,
        satisfactionImpact: -15
      }
    ]
  }
];

// Let's define the 6 Badges/Achievements
export const achievements: Badge[] = [
  {
    id: 'cust_champ',
    name: 'Customer Champion',
    description: 'Achieve a score of 85% or higher in Customer Focus representing supreme care.',
    icon: 'Award',
    requiredCompetency: 'CustomerFocus',
    threshold: 85
  },
  {
    id: 'rec_expert',
    name: 'Service Recovery Expert',
    description: 'Achieve a score of 85% or higher in Service Recovery signifying elite plan structuring.',
    icon: 'ShieldAlert',
    requiredCompetency: 'ServiceRecovery',
    threshold: 85
  },
  {
    id: 'ei_master',
    name: 'Emotional Intelligence Master',
    description: 'Achieve a score of 85% or higher in Emotional Intelligence signifying total composure.',
    icon: 'HeartHandshake',
    requiredCompetency: 'EmotionalIntelligence',
    threshold: 85
  },
  {
    id: 'comm_pro',
    name: 'Communication Pro',
    description: 'Achieve a score of 85% or higher in Communication denoting clear dialog routing.',
    icon: 'MessageSquareShare',
    requiredCompetency: 'Communication',
    threshold: 85
  },
  {
    id: 'lead_star',
    name: 'Leadership Star',
    description: 'Achieve a score of 85% or higher in Leadership signifying active employee coaching.',
    icon: 'Sparkles',
    requiredCompetency: 'Leadership',
    threshold: 85
  },
  {
    id: 'ret_specialist',
    name: 'Customer Retention Specialist',
    description: 'Retain Hassan Raza in style with a high Customer Satisfaction metric above 85.',
    icon: 'UserCheck',
    requiredCompetency: 'CustomerFocus', // fallback key; handled with satisfaction score separately
    threshold: 85
  }
];
