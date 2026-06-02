import { Scenario, RandomEvent, Badge } from '../types';

// Stage 1 Pool: Suspicious Transaction Detection
// Competency Focus: riskIdentification, amlKnowledge
export const stage1Pool: Scenario[] = [
  {
    id: 's1_scen1',
    title: 'Symmetrical Structuring',
    category: 'Deposit Smurfing',
    difficulty: 'easy',
    primaryCompetency: 'riskIdentification',
    narrative: 'A regular customer from a cash-based delivery store arrives at your branch and makes three cash deposits of PKR 4.8 Million, PKR 4.9 Million, and PKR 4.7 Million within 72 hours, staying just below the PKR 5.0 Million currency transaction reporting threshold set by the Central Bank.',
    dialogues: [
      {
        characterName: 'Imran (Account Representative)',
        avatarType: 'client_normal',
        dialogueText: 'Sir, our regular merchant depositor has been dividing his daily sales cash across consecutive days, staying just beneath our automated reporting flags.'
      }
    ],
    options: [
      {
        id: 's1_scen1_opt1',
        text: 'Ignore activities since each deposit is technically beneath the PKR 5.0M threshold.',
        isCorrect: false,
        explanation: 'Structuring transactions to deliberately stay below regulatory reporting thresholds is a major money-laundering offense and triggers immediate scrutiny.',
        scoreImpact: { riskIdentification: -10, amlKnowledge: -10, compliance: -10 }
      },
      {
        id: 's1_scen1_opt2',
        text: 'Review transactional history and create an Internal Risk Notification (IRN) file.',
        isCorrect: true,
        explanation: 'Excellent. Under AML protocols, "structuring" or "smurfing" just below reporting thresholds is a high-risk indicator that requires a comprehensive transactional review and potential escalation.',
        scoreImpact: { riskIdentification: 15, amlKnowledge: 10, compliance: 10 }
      },
      {
        id: 's1_scen1_opt3',
        text: 'Instantly notify the client that they are being monitored for structured deposits.',
        isCorrect: false,
        explanation: 'This constitutes "tipping-off", which is a criminal offense in many jurisdictions and alerts the bad actor of the bank\'s compliance investigations.',
        scoreImpact: { riskIdentification: 5, amlKnowledge: -15, compliance: -15, ethics: -5 }
      },
      {
        id: 's1_scen1_opt4',
        text: 'Close the customer\'s account immediately without conducting a previous evaluation.',
        isCorrect: false,
        explanation: 'Closing accounts immediately without proper investigation or reporting prevents necessary regulatory tracking and is against correct procedures.',
        scoreImpact: { riskIdentification: -10, compliance: -15, ethics: -10 }
      }
    ]
  },
  {
    id: 's1_scen2',
    title: 'The Silent Account Awakes',
    category: 'Dormant Account Activity',
    difficulty: 'easy',
    primaryCompetency: 'riskIdentification',
    narrative: 'A retail savings account registered to a retired government school teacher has lain completely dormant for 6 years, holding a balance of PKR 4,500. Suddenly, the account receives a wire transfer of PKR 12.5 Million (approx. USD 45,000) from an offshore shell firm, followed by rapid online ATM cash withdrawals.',
    dialogues: [
      {
        characterName: 'System Trigger Notification',
        avatarType: 'compliance_officer',
        dialogueText: 'WARNING Alert: Dormant Retail Account #0294719 has surpassed historical velocity thresholds by 270,000% within a 12-hour cycle.'
      }
    ],
    options: [
      {
        id: 's1_scen2_opt1',
        text: 'Allow the withdrawals as the incoming funds are cleared, and wait for the quarterly audit cycle.',
        isCorrect: false,
        explanation: 'Dormant accounts are prime targets for identity theft and money laundering. Immediate action is needed to lock funds and investigate.',
        scoreImpact: { riskIdentification: -15, compliance: -10, investigation: -5 }
      },
      {
        id: 's1_scen2_opt2',
        text: 'Temporarily freeze outgoing transactions on the dormant account and initiate a KYC update/verification check.',
        isCorrect: true,
        explanation: 'Perfect! Restricting further rapid outflows while confirming the account owner\'s identity and source of funds is standard practice to mitigate risk.',
        scoreImpact: { riskIdentification: 15, compliance: 10, amlKnowledge: 10, investigation: 10 }
      },
      {
        id: 's1_scen2_opt3',
        text: 'Call the client to congratulate them on their windfall without reviewing the transaction source.',
        isCorrect: false,
        explanation: 'Calling without verifying the client\'s genuine presence is unsafe (it could be an account takeover) and bypasses proper audit trail updates.',
        scoreImpact: { riskIdentification: -5, communication: 5, investigation: -10 }
      },
      {
        id: 's1_scen2_opt4',
        text: 'Assume the retired teacher made a successful investment and flag it as a one-off private transfer.',
        isCorrect: false,
        explanation: 'Unexplained high-value foreign remittances onto dormant accounts registered to retirees represent classic mule-account behavior.',
        scoreImpact: { riskIdentification: -15, amlKnowledge: -10, compliance: -10 }
      }
    ]
  },
  {
    id: 's1_scen3',
    title: 'The Rapid Route Smurfers',
    category: 'Multiple Branch Integration',
    difficulty: 'medium',
    primaryCompetency: 'amlKnowledge',
    narrative: 'Your central audit console reports that five different branches across your city received in-person cash deposits of PKR 900,000 each, made into the exact same import-export firm account on the same business morning by different individuals.',
    dialogues: [
      {
        characterName: 'Aisha (Regional Operations Lead)',
        avatarType: 'auditor',
        dialogueText: 'Manager, we have a smurfing ring. Multiple individuals are physically depositing cash in different regions to feed a single beneficiary account before end-of-day clearing.'
      }
    ],
    options: [
      {
        id: 's1_scen3_opt1',
        text: 'Consolidate the transactions under a single customer profile, freeze the funds, and escalate to compliance.',
        isCorrect: true,
        explanation: 'Spot on. This is multi-location structuring designed to defeat individual branch limits. By aggregating files, we expose the underlying integration run.',
        scoreImpact: { amlKnowledge: 15, riskIdentification: 15, compliance: 10 }
      },
      {
        id: 's1_scen3_opt2',
        text: 'Congratulate each branch for achieving high cash intake and request them to accept future deposits with speed.',
        isCorrect: false,
        explanation: 'Failing to see the systematic coordination of money mule smurfing is a severe compliance oversight that risks regulatory penalties.',
        scoreImpact: { amlKnowledge: -15, riskIdentification: -15, compliance: -15 }
      },
      {
        id: 's1_scen3_opt3',
        text: 'Submit five separate branch-level inquiries and let them resolve them independently next week.',
        isCorrect: false,
        explanation: 'Siloed information is an attacker\'s biggest advantage. Failing to coordinate on an obvious coordinated network compromises the bank\'s defense.',
        scoreImpact: { riskIdentification: 5, compliance: -10, investigation: -10 }
      },
      {
        id: 's1_scen3_opt4',
        text: 'Charge a "high-frequency deposit fee" to increase branch revenues.',
        isCorrect: false,
        explanation: 'This does not address the regulatory underlying risk and treats a major financial crime indicator as a commercial opportunity.',
        scoreImpact: { amlKnowledge: -10, compliance: -15, ethics: -15 }
      }
    ]
  },
  {
    id: 's1_scen4',
    title: 'The Sudden High-Yield Merchant',
    category: 'Inconsistent Client Profiles',
    difficulty: 'easy',
    primaryCompetency: 'riskIdentification',
    narrative: 'A client registered as a "part-time freelance graphic designer" with a declared monthly income of PKR 80,000 receives three consecutive international wire transfers of USD 48,000 (PKR 13.3 Million each) within two weeks from an agricultural equipment cooperative in Eastern Europe.',
    options: [
      {
        id: 's1_scen4_opt1',
        text: 'Approve the incoming foreign drafts quickly to earn processing commission.',
        isCorrect: false,
        explanation: 'The customer\'s incoming funds are completely inconsistent with their registered profession and corporate background, demanding investigation.',
        scoreImpact: { riskIdentification: -15, compliance: -15, ethics: -5 }
      },
      {
        id: 's1_scen4_opt2',
        text: 'Request the customer to provide contract documents, invoices, and verified proof representing the services rendered.',
        isCorrect: true,
        explanation: 'Yes! Requesting documentation to verify the source and purpose of transactions which are inconsistent with the customer profile is standard Enhanced Due Diligence (EDD).',
        scoreImpact: { riskIdentification: 15, compliance: 15, amlKnowledge: 10 }
      },
      {
        id: 's1_scen4_opt3',
        text: 'Advise the designer to change their profile to "Global Agro Exporter" to bypass future alert triggers.',
        isCorrect: false,
        explanation: 'This is enabler behavior. Assisting a customer in manipulating account metadata to bypass automated compliance controls is illegal.',
        scoreImpact: { riskIdentification: -5, compliance: -20, ethics: -20 }
      },
      {
        id: 's1_scen4_opt4',
        text: 'Notify the regional exporter bank of possible fraud without checking our own client records.',
        isCorrect: false,
        explanation: 'While international channels are vital, standard operational protocol is to first hold the transactions internally and request verification from your primary customer.',
        scoreImpact: { riskIdentification: 5, compliance: 5, investigation: -5 }
      }
    ]
  },
  {
    id: 's1_scen5',
    title: 'High-Volume Digital Shells',
    category: 'Rapid In-and-Out Transfers',
    difficulty: 'medium',
    primaryCompetency: 'riskIdentification',
    narrative: 'A newly opened e-commerce startup account receives several small digital transfers totaling PKR 20 Million from 150 individual cards, and transfers the entire aggregate amount to an offshore account in Panama within 4 hours, leaving a residual account balance of almost zero.',
    options: [
      {
        id: 's1_scen5_opt1',
        text: 'Flag this as a highly efficient payment cycle processing volume.',
        isCorrect: false,
        explanation: 'This is a "pass-through" or "conduit" account pattern, classic for rapid layer integration of funds before authorities can respond.',
        scoreImpact: { riskIdentification: -15, amlKnowledge: -10, compliance: -10 }
      },
      {
        id: 's1_scen5_opt2',
        text: 'Place a temporary security hold on outgoing corporate transfers, analyze beneficiary connection, and request UBO documents.',
        isCorrect: true,
        explanation: 'Correct! Rapid conduit transfers with immediate offshore exits are high-velocity indicators of money laundering and must be investigated before funds disappear.',
        scoreImpact: { riskIdentification: 15, amlKnowledge: 15, compliance: 10, investigation: 10 }
      },
      {
        id: 's1_scen5_opt3',
        text: 'Deduct high service charges on international wire transfers and let them route out.',
        isCorrect: false,
        explanation: 'Profit extraction must never supersede compliance protocols. Allowing money laundering while charging fees constitutes a grave compliance breach.',
        scoreImpact: { riskIdentification: -10, compliance: -15, ethics: -15 }
      },
      {
        id: 's1_scen5_opt4',
        text: 'Suggest that the client divide their offshore routing through different islands to reduce transaction fees.',
        isCorrect: false,
        explanation: 'Actively counseling clients on how to route transactions is facilitating illicit routing, a crime.',
        scoreImpact: { riskIdentification: -20, compliance: -20, ethics: -20 }
      }
    ]
  },
  {
    id: 's1_scen6',
    title: 'The High-Value Anonymous Cash Withdrawal',
    category: 'Unusual Cash Withdrawals',
    difficulty: 'medium',
    primaryCompetency: 'riskIdentification',
    narrative: 'A customer holding a humble salary account receives PKR 10.0 Million from a land sale and attempts to withdraw PKR 9.8 Million in cash in a single checkout, claiming that agricultural land deals can only be physically transacted in paper currency paper.',
    options: [
      {
        id: 's1_scen6_opt1',
        text: 'Approve the cash withdrawal instantly to keep the customer happy and secure his corporate goodwill.',
        isCorrect: false,
        explanation: 'Processing giant cash withdrawals on personal accounts without reviewing land registry receipts or filing CTR documents exposes the branch to systemic fraud vectors.',
        scoreImpact: { riskIdentification: -15, compliance: -10, ethics: -5 }
      },
      {
        id: 's1_scen6_opt2',
        text: 'Request formal registered land sale agreements, explain the CTR requirement, and suggest a bank draft/pay order instead.',
        isCorrect: true,
        explanation: 'Great action. Directing cash-intensive clients toward secure bank instruments or validating land deeds protects the system and handles high physical cash risks.',
        scoreImpact: { riskIdentification: 15, compliance: 15, communication: 10 }
      },
      {
        id: 's1_scen6_opt3',
        text: 'Tell him you can bypass the CTR if he withdraws PKR 4.9 Million today and PKR 4.9 Million tomorrow.',
        isCorrect: false,
        explanation: 'Instructing a client on how to segment transactions to evade automated currency reports is structuring collusion.',
        scoreImpact: { amlKnowledge: -25, compliance: -25, ethics: -25 }
      },
      {
        id: 's1_scen6_opt4',
        text: 'Decline the transaction and call the police on the spot accusing him of illicit land grabbing.',
        isCorrect: false,
        explanation: 'Extreme defensive escalations without systematic proof violate compliance operational standards and client relationship decency.',
        scoreImpact: { communication: -10, investigation: -10 }
      }
    ]
  }
];

// Stage 2 Pool: Customer Interaction & Pressure
// Competency Focus: ethics, communication
export const stage2Pool: Scenario[] = [
  {
    id: 's2_scen1',
    title: 'The Outraged Landmark Client',
    category: 'VIP Customer Pressure',
    difficulty: 'medium',
    primaryCompetency: 'communication',
    narrative: 'A highly affluent local industrialist, who holds PKR 450 Million in deposit assets at your branch, arrives at your desk furious. He demands that you instantly waive cash declaration requirements for his private luxury vehicle import deposit of PKR 15 Million.',
    dialogues: [
      {
        characterName: 'Mian Tariq (VIP Industrialist)',
        avatarType: 'client_vip',
        dialogueText: 'Do you know how much tax my company registers annually in this town? I have banked here for 15 years. This intrusive questioning must stop immediately, or my entire balance goes to competitor banks before noon.'
      }
    ],
    options: [
      {
        id: 's2_scen1_opt1',
        text: 'Waive the check and authorize the deposit as an exception to prevent a massive branch deposit flight.',
        isCorrect: false,
        explanation: 'Caving to financial threat on statutory AML checks compromises regulatory duties. Compliance rules apply equally to all, including VIPs.',
        scoreImpact: { ethics: -15, compliance: -15, communication: -5 }
      },
      {
        id: 's2_scen1_opt2',
        text: 'Explain licensing and central bank AML regulations calmly, asserting that documenting this is a standard statutory bank protection act.',
        isCorrect: true,
        explanation: 'Outstanding leadership. Explaining that the standard process protects the bank—and the client—from procedural non-compliance defuses the argument ethically and firmly.',
        scoreImpact: { communication: 15, ethics: 15, compliance: 10 }
      },
      {
        id: 's2_scen1_opt3',
        text: 'Hostilely refuse his commercial account transactions and loudly accuse him of tax evasion in the branch lobby.',
        isCorrect: false,
        explanation: 'Aggressive customer handling violates professional standards and compromises confidentiality protocols or "tipping-off" rules.',
        scoreImpact: { communication: -15, ethics: -10, compliance: -5 }
      },
      {
        id: 's2_scen1_opt4',
        text: 'Tell him to split the deposits over the next week to avoid triggering the automated system alerts.',
        isCorrect: false,
        explanation: 'This is structuring education - a major compliance breach. You are showing a high-risk client how to defeat the systems you are paid to protect.',
        scoreImpact: { ethics: -25, compliance: -25, amlKnowledge: -20 }
      }
    ]
  },
  {
    id: 's2_scen2',
    title: 'An Aggressive Defense',
    category: 'Client Refusal to Disclose',
    difficulty: 'medium',
    primaryCompetency: 'communication',
    narrative: 'A customer attempting to wire PKR 8.5 Million to a construction contractor in Istanbul becomes highly agitated when asked for standard documentation confirming the project\'s engineering invoice. She starts shouting at your tellers, calling them "thieves" and holding up the queue.',
    dialogues: [
      {
        characterName: 'Saima Khan (Customer)',
        avatarType: 'client_angry',
        dialogueText: 'This is my hard-earned generational inheritance! Why do you care about Istanbul? You have absolutely no right to interfere with my private arrangements. Process it now!'
      }
    ],
    options: [
      {
        id: 's2_scen2_opt1',
        text: 'Process the transaction to restore peace and safety to the lobby floor.',
        isCorrect: false,
        explanation: 'Letting aggressive clients bypass verification creates a security backdoor. Hostility is frequently used to bypass standard scrutiny.',
        scoreImpact: { communication: -10, compliance: -15, riskIdentification: -5 }
      },
      {
        id: 's2_scen2_opt2',
        text: 'Politely de-escalate, escort the customer to a private room, and explain that international destination protocols require invoice attachments.',
        isCorrect: true,
        explanation: 'Superb customer management. Escorting aggressive clients to private offices resolves lobby disruption while strictly upholding mandatory cross-border verification rules.',
        scoreImpact: { communication: 15, compliance: 10, ethics: 10 }
      },
      {
        id: 's2_scen2_opt3',
        text: 'Refuse service and lock them out of the building without completing any report or KYC.',
        isCorrect: false,
        explanation: 'Refusing service without proper reporting or checking underlying risk does not resolve compliance verification and ruins customer relationships.',
        scoreImpact: { communication: -5, compliance: -5, investigation: -10 }
      },
      {
        id: 's2_scen2_opt4',
        text: 'Agree to process half of it now without asking for documents, and routing the other half next month.',
        isCorrect: false,
        explanation: 'Suggesting a structured routing exception directly violates transaction integrity guidelines.',
        scoreImpact: { compliance: -20, ethics: -15, communication: -10 }
      }
    ]
  },
  {
    id: 's2_scen3',
    title: 'The Politician\'s Request',
    category: 'Influential PEP scrutiny',
    difficulty: 'hard',
    primaryCompetency: 'ethics',
    narrative: 'A newly elected provincial minister arrives with an entourage. He requests the expedited opening of a complex trust account for an undisclosed foundation, without providing standard Ultimate Beneficial Owner (UBO) identities, stating that "time is of the essence for state charity work."',
    dialogues: [
      {
        characterName: 'Minister Kamal (Political Leader)',
        avatarType: 'client_vip',
        dialogueText: 'These funds are destined for immediate relief projects. Delaying this paperwork delays humanitarian aid, manager. My office will remember your compliance bureaucracy.'
      }
    ],
    options: [
      {
        id: 's2_scen3_opt1',
        text: 'Bypass standard PEP approvals to assist the relief speed, trusting the minister\'s prominent public standing.',
        isCorrect: false,
        explanation: 'Politically Exposed Persons (PEPs) require mandatory Enhanced Due Diligence (EDD) and sign-off from senior compliance committees under global legal frameworks.',
        scoreImpact: { ethics: -15, compliance: -20, amlKnowledge: -10 }
      },
      {
        id: 's2_scen3_opt2',
        text: 'Insist that despite the noble cause, PEP tracking and UBO registry are statutory requirements that cannot be bypassed.',
        isCorrect: true,
        explanation: 'Excellent ethical stance. Upholding integrity under political pressure is crucial. All PEP entities require thorough declaration and senior officer approval.',
        scoreImpact: { ethics: 15, compliance: 15, communication: 10 }
      },
      {
        id: 's2_scen3_opt3',
        text: 'Directly open a retail account for him instead, keeping the trust metadata hidden so it avoids automatic system checks.',
        isCorrect: false,
        explanation: 'Intentionally hiding structural trusts or PEP affiliations is severe criminal non-compliance and exposes the bank to catastrophic risk.',
        scoreImpact: { ethics: -25, compliance: -25, amlKnowledge: -20 }
      },
      {
        id: 's2_scen3_opt4',
        text: 'Accept the account application but charge a substantial "fast-track processing fee" to buy goodwill.',
        isCorrect: false,
        explanation: 'Leveraging regulatory bypass for financial gain is briberous and corrupt commercial behavior under legal statutes.',
        scoreImpact: { ethics: -20, compliance: -15, amlKnowledge: -10 }
      }
    ]
  },
  {
    id: 's2_scen4',
    title: 'The Silent Partner',
    category: 'Refusal of Source of Funds',
    difficulty: 'medium',
    primaryCompetency: 'ethics',
    narrative: 'A corporate representative tries to open an account for an import company. When you request the government-issued registration document containing the names of the shareholders, he refuses, claiming the parent company is protected by strict Caribbean offshore confidentiality contracts.',
    options: [
      {
        id: 's2_scen4_opt1',
        text: 'Refuse to open the account until the Ultimate Beneficial Owner (UBO) is fully identified and documented.',
        isCorrect: true,
        explanation: 'Perfect decision. Identifying the natural person who owns or controls the customer (UBO) is an unskippable requirement of Customer Due Diligence (CDD).',
        scoreImpact: { ethics: 15, compliance: 15, amlKnowledge: 10 }
      },
      {
        id: 's2_scen4_opt2',
        text: 'Open the corporate account, but mark the corporate status as "Highly Private" to skip the system flag.',
        isCorrect: false,
        explanation: 'Intentionally circumventing automated validation routines violates global corporate governance and regulatory compliance frameworks.',
        scoreImpact: { ethics: -15, compliance: -20, amlKnowledge: -10 }
      },
      {
        id: 's2_scen4_opt3',
        text: 'Advise them to find a local nominee shareholder to dummy-sign the registry paperwork.',
        isCorrect: false,
        explanation: 'You are instructing a client on how to execute proxy identity fraud, a major money laundering crime.',
        scoreImpact: { ethics: -25, compliance: -25, communication: -10 }
      },
      {
        id: 's2_scen4_opt4',
        text: 'Rely on their high-quality brochure and corporate verbal assurances, proceeding without offshore details.',
        isCorrect: false,
        explanation: 'Verbal assurances furnish no legal standing. AML mandates direct, independent, verifiable proof of ownership structures.',
        scoreImpact: { ethics: -10, compliance: -15, riskIdentification: -10 }
      }
    ]
  },
  {
    id: 's2_scen5',
    title: 'The Celebrity Builder\'s Threat',
    category: 'Influential Media Pressure',
    difficulty: 'hard',
    primaryCompetency: 'communication',
    narrative: 'A highly recognized media celebrity and real-estate mogul attempts to cash a PKR 25 Million check from an unverified trust. When asked for source documentation, he live-streams the conversation to millions of social media followers, claiming current banking staff are abusing civil customers.',
    dialogues: [
      {
        characterName: 'M. Shafi (Celebrity Mogul)',
        avatarType: 'client_vip',
        dialogueText: 'Check this out, followers. This tiny bureaucrat is locking down my lawful construction payroll cash. Let\'s boycott this establishment together unless he signs this check right now!'
      }
    ],
    options: [
      {
        id: 's2_scen5_opt1',
        text: 'Quickly clear the check on camera to save the bank\'s public relations from going viral.',
        isCorrect: false,
        explanation: 'Caving to live social-media recording at the expense of verified trace checks creates massive audit leaks and indicates vulnerability to media blackmail.',
        scoreImpact: { communication: -10, ethics: -20, compliance: -20 }
      },
      {
        id: 's2_scen5_opt2',
        text: 'Address the camera politely, reiterating that the identity verification protects the public transaction lines from fraud, and ask him to discuss invoice documents privately.',
        isCorrect: true,
        explanation: 'Phenomenal composure. Publicly defending standard security as client protective checks defuses media intimidation without compromising regulatory protocols.',
        scoreImpact: { communication: 20, compliance: 15, ethics: 15 }
      },
      {
        id: 's2_scen5_opt3',
        text: 'Shout back to stop recording, knock the phone out of his hand, and cancel his account status.',
        isCorrect: false,
        explanation: 'Responding with physical or verbal anger escalates regulatory tension, damages corporate representation, and fails professional duty.',
        scoreImpact: { communication: -20, compliance: -5 }
      }
    ]
  },
  {
    id: 's2_scen6',
    title: 'An Insider Shortcut Proposal',
    category: 'Internal Staff Collusion Pressure',
    difficulty: 'hard',
    primaryCompetency: 'ethics',
    narrative: 'Your branch\'s top outstanding loan sales officer approaches you. He asks you to waive the intensive source-of-wealth validation check for a major borrower wishing to close a high-interest mortgage early using a large cash wire from Seychelles.',
    dialogues: [
      {
        characterName: 'Asad (Senior Loan Officer)',
        avatarType: 'branch_manager',
        dialogueText: 'Boss, this mortgage closure hits our branch KPI target perfectly. The funding is from an offshore company in Seychelles. Let\'s skip the detail. Regulatory audits only check 5% of closed accounts anyway!'
      }
    ],
    options: [
      {
        id: 's2_scen6_opt1',
        text: 'Waive the Seychelles source-of-wealth inquiry to help your star sales officer and secure your branch commissions.',
        isCorrect: false,
        explanation: 'Bypassing offshore verifying guidelines to achieve personal commissions is direct internal corruption. This makes you an active enabler of illicit capital placement.',
        scoreImpact: { ethics: -25, compliance: -25, investigation: -15 }
      },
      {
        id: 's2_scen6_opt2',
        text: 'Reject the shortcut, insist on reviewing the source-of-wealth files, and generate a record of the Seychelles origin in the transaction diary.',
        isCorrect: true,
        explanation: 'Excellent ethics. Sticking to high compliance standards despite peer selling pressures protects the financial infrastructure from regulatory disciplinary hits.',
        scoreImpact: { ethics: 20, compliance: 20, riskIdentification: 10 }
      },
      {
        id: 's2_scen6_opt3',
        text: 'Threaten the sales officer with immediate firing and cancel all loan accounts at your branch.',
        isCorrect: false,
        explanation: 'While holding subordinates accountable is crucial, launching dramatic branch-wide shutdowns without systematic reviews is operationally disruptive and erratic.',
        scoreImpact: { communication: -10, ethics: 5 }
      }
    ]
  }
];

// Stage 3 Pool: Investigation Phase (Detailed Dashboard required)
// Competency Focus: investigation, riskIdentification
export const stage3Pool: Scenario[] = [
  {
    id: 's3_scen1',
    title: 'The Digital Asset Nexus',
    category: 'Linked Account Clustering',
    difficulty: 'medium',
    primaryCompetency: 'investigation',
    narrative: 'You are reviewing a system trigger alerting that five retail customer accounts, all registered to students utilizing rooming-house addresses, receive incoming wires from high-risk Baltic crypto exchanges and pass them instantly to a single offshore exporter.',
    investigationData: {
      customerProfile: {
        name: 'Saad Ahmed (Student Cluster)',
        age: 22,
        occupation: 'Undergraduate Student',
        riskRating: 'High',
        joinedDate: '2025-08-14',
        monthlyIncomeDeclared: 'PKR 25,000'
      },
      transactionHistory: [
        { date: '2026-05-28', description: 'Incoming Wire from BalticExchange SE', amount: 'PKR 1,450,000', type: 'Credit', locationOrChannel: 'Digital API Routing' },
        { date: '2026-05-28', description: 'Outbound Transfer to Al-Sadiq Export Ltd', amount: 'PKR 1,445,000', type: 'Debit', locationOrChannel: 'Online Banking' },
        { date: '2026-05-29', description: 'Incoming Wire from CryptPay LLC', amount: 'PKR 1,800,000', type: 'Credit', locationOrChannel: 'Digital API Routing' },
        { date: '2026-05-29', description: 'Outbound Transfer to Al-Sadiq Export Ltd', amount: 'PKR 1,795,000', type: 'Debit', locationOrChannel: 'Online Banking' }
      ],
      beneficiaryAccounts: [
        { name: 'Al-Sadiq Export Ltd', accountNumber: 'HU-920471927', bankName: 'Budapest Merchants Bank', country: 'Hungary / EU-High-Risk', relationshipStatus: 'Alleged Vendor' }
      ],
      sourceOfFunds: {
        declaredSource: 'Fathers Monthly Allowance',
        actualObserved: 'Incoming crypto exchanges acting as a high-frequency routing bridge.',
        documentsProvided: 'Generic student ID card photocopies with no verified financial statements.'
      },
      riskFlags: [
        'Rapid depletion of funds (Passthrough Account)',
        'Mule Account Indicators (Student profile with high transaction volumes)',
        'Transactions originating from unregulated Virtual Asset Service Providers (VASPs)',
        'Consolidated payments routing to a high-risk offshore entity'
      ]
    },
    options: [
      {
        id: 's3_scen1_opt1',
        text: 'Dismiss the alert because these are just students trading crypto.',
        isCorrect: false,
        explanation: 'Failing to act on coordinated high-velocity passthrough accounts registered to low-income students is a signature money-mule compliance error.',
        scoreImpact: { investigation: -15, riskIdentification: -10, compliance: -10 }
      },
      {
        id: 's3_scen1_opt2',
        text: 'Audit physical addresses across student records, map the routing networks, freeze outbound transfers, and prepare a compliance escalation report.',
        isCorrect: true,
        explanation: 'Outstanding professional work. Tracing the linked physical address, clustering the accounts, freezing outward flow, and documenting the full routing mechanism is textbook compliance intelligence.',
        scoreImpact: { investigation: 20, riskIdentification: 15, compliance: 10 }
      },
      {
        id: 's3_scen1_opt3',
        text: 'E-mail the students asking them to change their transaction size beneath automated limits.',
        isCorrect: false,
        explanation: 'This constitutes assisting in structuring and tipping-off, direct regulatory violations.',
        scoreImpact: { investigation: -5, compliance: -15, communication: 5 }
      }
    ]
  },
  {
    id: 's3_scen2',
    title: 'The Phantom Importer',
    category: 'Trade-Based Money Laundering',
    difficulty: 'hard',
    primaryCompetency: 'investigation',
    narrative: 'Your trade finance desk has processed multiple letters of credit for Zenith Textiles. High-volume export shipments of premium cotton goods are invoiced at 400% of standard globemarket value, with funds routed to an offshore shell group in Dubai.',
    investigationData: {
      customerProfile: {
        name: 'Zenith Textiles Trading',
        age: 39,
        occupation: 'Commercial Import/Export',
        riskRating: 'High',
        joinedDate: '2024-03-11',
        monthlyIncomeDeclared: 'PKR 8,000,000'
      },
      transactionHistory: [
        { date: '2026-05-10', description: 'LC Drawee: Premium Cotton Invoicing', amount: 'PKR 45,000,000', type: 'Credit', locationOrChannel: 'Documentary Collection' },
        { date: '2026-05-12', description: 'Outbound wire to GulfTrade Cayman', amount: 'PKR 44,050,000', type: 'Debit', locationOrChannel: 'Corporate Remittance' }
      ],
      beneficiaryAccounts: [
        { name: 'GulfTrade Cayman', accountNumber: 'KY-441208', bankName: 'Offshore Trust Bank', country: 'Cayman Islands', relationshipStatus: 'Logistics Vendor' }
      ],
      sourceOfFunds: {
        declaredSource: 'Import Financing Bills',
        actualObserved: 'Extreme over-invoicing of physical merchandise to move massive capital offshore.',
        documentsProvided: 'Cotton Quality Certificates where weights are inconsistent with standard container ship manifests.'
      },
      riskFlags: [
        'Trade-Based Money Laundering (TBML) indicators',
        'Significant over-valuation of exported luxury materials',
        'Beneficiary established in a notable offshore banking haven'
      ]
    },
    options: [
      {
        id: 's3_scen2_opt1',
        text: 'Ignore trade invoice levels since global pricing fluctuated in historical cycles.',
        isCorrect: false,
        explanation: 'Failing to identify Trade-Based Money Laundering (TBML) through gross mispricing facilitates capital flight and illegal offshore integration.',
        scoreImpact: { investigation: -15, riskIdentification: -15, compliance: -10 }
      },
      {
        id: 's3_scen2_opt2',
        text: 'Compare custom shipping bills against market price indexes, confirm container weights on bill of lading, and freeze the documentary credit cycle.',
        isCorrect: true,
        explanation: 'Excellent. Cross-verifying port bills of lading, pricing indices, and weight manifests to uncover under/over invoicing is essential in identifying trade-based crime.',
        scoreImpact: { investigation: 20, riskIdentification: 15, compliance: 15 }
      },
      {
        id: 's3_scen2_opt3',
        text: 'Approve the trade drafts to secure branch corporate volumes targets.',
        isCorrect: false,
        explanation: 'Placing corporate targets above money-laundering detection is a severe ethical and regulatory breach of officer responsibilities.',
        scoreImpact: { investigation: -10, ethics: -20, compliance: -20 }
      }
    ]
  },
  {
    id: 's3_scen3',
    title: 'The Non-Profit Conduit',
    category: 'Sheltered Charity Abuse',
    difficulty: 'hard',
    primaryCompetency: 'investigation',
    narrative: 'You trace high-velocity cash collections from rural centers deposited into a registered non-profit organization focused on "educational support". Within 24 hours, these funds are compiled and sent to offshore non-disclosed entities in high-risk foreign borders.',
    investigationData: {
      customerProfile: {
        name: 'Society for Local Advancement',
        age: 45,
        occupation: 'Registered NGO / Non-Profit',
        riskRating: 'Critical',
        joinedDate: '2022-01-19',
        monthlyIncomeDeclared: 'PKR 1,500,000'
      },
      transactionHistory: [
        { date: '2026-05-20', description: 'Consolidated Branch Cash Deposits', amount: 'PKR 6,800,000', type: 'Credit', locationOrChannel: 'Over-the-Counter (Rural Branches)' },
        { date: '2026-05-21', description: 'Outbound Remittance to FrontierCare', amount: 'PKR 6,750,000', type: 'Debit', locationOrChannel: 'Telegraphic Transfer' }
      ],
      beneficiaryAccounts: [
        { name: 'FrontierCare Association', accountNumber: 'TR-83940173', bankName: 'Frontier Solidarity Trust', country: 'High-risk Border Region', relationshipStatus: 'Affiliated Affiliate NGO' }
      ],
      sourceOfFunds: {
        declaredSource: 'Public Charity Donations',
        actualObserved: 'Large unexplained cash flows from multiple cities without donor tracking registers.',
        documentsProvided: 'Generic local charity registration registration certificates.'
      },
      riskFlags: [
        'Risk of Terrorism Financing (TF) through charitable conduits',
        'Anonymous cash structures feeding international frontier jurisdictions',
        'Zero accountability records on retail cash donation sources'
      ]
    },
    options: [
      {
        id: 's3_scen3_opt1',
        text: 'Process the transfer normally, noting that charities require flexible paperwork.',
        isCorrect: false,
        explanation: 'Charitable entities are historically vulnerable to abuse by illicit actors. Failure to monitor risk borders leaves the bank open to severe international blacklist penalties.',
        scoreImpact: { investigation: -15, riskIdentification: -15, compliance: -15 }
      },
      {
        id: 's3_scen3_opt2',
        text: 'Halt telegraphic transfer, request full donor breakdown logbooks, verify cross-border approval certificates, and submit an STR.',
        isCorrect: true,
        explanation: 'Correct! Halting suspicious, unstructured cross-border non-profit transfers to high-risk zones is an absolute emergency precaution against charity-based terrorism financing.',
        scoreImpact: { investigation: 20, riskIdentification: 15, compliance: 15, ethics: 10 }
      },
      {
        id: 's3_scen3_opt3',
        text: 'Direct the charity representative to divide the remittances beneath central tracking thresholds.',
        isCorrect: false,
        explanation: 'Re-structuring the client\'s regulatory profile to bypass charity oversight is highly unethical and constitutes a severe breach of banking standards.',
        scoreImpact: { ethics: -15, compliance: -20, investigation: -10 }
      }
    ]
  },
  {
    id: 's3_scen4',
    title: 'The Sudden Cash Flow Surges',
    category: 'High-Velocity Smurfing Detection',
    difficulty: 'medium',
    primaryCompetency: 'investigation',
    narrative: 'A medical equipment supply firm which previously only received monthly commercial hospital drafts suddenly begins depositing massive volumes of raw physical cash at ATM terminals during midnight slots, which are instantly wired to a private holding firm.',
    investigationData: {
      customerProfile: {
        name: 'MediCare Equipment Supplies',
        age: 32,
        occupation: 'Healthcare Logistics',
        riskRating: 'Medium',
        joinedDate: '2023-11-05',
        monthlyIncomeDeclared: 'PKR 12,000,000'
      },
      transactionHistory: [
        { date: '2026-05-25', description: 'Consolidated Cash ATM Deposits (Midnight)', amount: 'PKR 4,850,000', type: 'Credit', locationOrChannel: 'Multiple ATM terminals' },
        { date: '2026-05-26', description: 'Instant Wire to Apex Holding LLC', amount: 'PKR 4,800,000', type: 'Debit', locationOrChannel: 'Fast EFT Client UI' }
      ],
      beneficiaryAccounts: [
        { name: 'Apex Holding LLC', accountNumber: 'AE-394017201', bankName: 'Dubai Horizon Bank', country: 'United Arab Emirates', relationshipStatus: 'Investment Advisor' }
      ],
      sourceOfFunds: {
        declaredSource: 'Clinic Cash Sales',
        actualObserved: 'Abrupt cash generation without any clinical point-of-sale invoice receipts.',
        documentsProvided: 'A list of self-written receipts with matching physical signatures.'
      },
      riskFlags: [
        'Atypical cash deposits conducted during off-hours structured beneath limits',
        'Immediate wire diversion of liquid asset holdings offshore',
        'Abrupt shift from professional corporate checks to unstable raw cash feeds'
      ]
    },
    options: [
      {
        id: 's3_scen4_opt1',
        text: 'Mark the transfers clear because clinical units are retail systems.',
        isCorrect: false,
        explanation: 'A medical logistics b2b firm has no reason to collect massive raw cash via regional retail ATMs. This pattern is a key indicator of cash integration.',
        scoreImpact: { investigation: -15, riskIdentification: -10, compliance: -10 }
      },
      {
        id: 's3_scen4_opt2',
        text: 'Restrict ATM deposit credentials, demand verified b2b clinic sales ledger files, and escalate the pattern directly to AML unit.',
        isCorrect: true,
        explanation: 'Superb and thorough investigative reasoning. Restricting ATM bypass avenues while verifying invoices protects transaction trails perfectly.',
        scoreImpact: { investigation: 20, riskIdentification: 15, compliance: 10 }
      },
      {
        id: 's3_scen4_opt3',
        text: 'Advise the company manager on how to expand his ATM card fleet to evade alerts.',
        isCorrect: false,
        explanation: 'Assisting clients in circumventing automated alert boundaries is illegal collusion.',
        scoreImpact: { compliance: -25, ethics: -20, investigation: -15 }
      }
    ]
  },
  {
    id: 's3_scen5',
    title: 'The Gold Bullion Bridge',
    category: 'High-Value Asset Laundering',
    difficulty: 'hard',
    primaryCompetency: 'investigation',
    narrative: 'You notice a series of high-value local inward SWIFT wires into a newly opened holding company designated "General Crafts Trade". The customer withdraws PKR 18 Million within 48 hours to acquire raw gold bullion bars from a local metal trader.',
    investigationData: {
      customerProfile: {
        name: 'General Crafts Trade LLC',
        age: 28,
        occupation: 'Artisanal Distribution',
        riskRating: 'High',
        joinedDate: '2026-02-18',
        monthlyIncomeDeclared: 'PKR 500,000'
      },
      transactionHistory: [
        { date: '2026-05-18', description: 'Incoming Swift Transfer: Zenith Intl Holding', amount: 'PKR 18,200,000', type: 'Credit', locationOrChannel: 'International Wire' },
        { date: '2026-05-19', description: 'Teller payout to Bullion Metal Traders', amount: 'PKR 18,000,000', type: 'Debit', locationOrChannel: 'Over-The-Counter Draft' }
      ],
      beneficiaryAccounts: [
        { name: 'Bullion Metal Traders', accountNumber: 'PK-29471927', bankName: 'National Commodity Bank', country: 'Pakistan', relationshipStatus: 'Alleged Asset Vendor' }
      ],
      sourceOfFunds: {
        declaredSource: 'Foreign inheritance and art craft brokerage',
        actualObserved: 'Immediate conversion of shell company funds into highly liquid, portable precious metal formats.',
        documentsProvided: 'Unverified self-attested corporate statements of an offshore shell entity.'
      },
      riskFlags: [
        'Conversion of corporate funds into anonymous physical transportable assets (Gold Bullion)',
        'Extreme mismatch between owner occupational background and wire scales',
        'Immediate cash-out of international transfers within 48 hours'
      ]
    },
    options: [
      {
        id: 's3_scen5_opt1',
        text: 'Validate the transaction quickly since gold is a secure financial standard investment.',
        isCorrect: false,
        explanation: 'Converting unverified incoming offshore wires directly into highly anonymous, portable physical gold bullion is a textbook laundering technique and requires immediate verification of UBO sources.',
        scoreImpact: { investigation: -15, riskIdentification: -15, compliance: -10 }
      },
      {
        id: 's3_scen5_opt2',
        text: 'Halt matching metal purchase orders, freeze assets, request the international sender\'s registered AML status, and submit an STR.',
        isCorrect: true,
        explanation: 'Expert investigation. Demanding underlying verification of the sending offshore entity while holding cash transitions to raw gold restricts rapid asset layer conversions.',
        scoreImpact: { investigation: 20, riskIdentification: 15, compliance: 15 }
      },
      {
        id: 's3_scen5_opt3',
        text: 'Suggest that they purchase diamonds instead because they are easier to store in deposit lockers secretly.',
        isCorrect: false,
        explanation: 'This is active collusion and assisting a money launderer in concealing asset trails.',
        scoreImpact: { ethics: -30, compliance: -30, investigation: -15 }
      }
    ]
  },
  {
    id: 's3_scen6',
    title: 'The Real Estate Escrow Maze',
    category: 'Property Transaction Integration',
    difficulty: 'hard',
    primaryCompetency: 'investigation',
    narrative: 'An inactive shell corporation deposits three foreign wires of PKR 15.0 Million each. The funds are routed to a local luxury real estate developer\'s escrow ledger, but the developer cancels focus within 24 hours, requesting the refund of PKR 44 Million be sent to a physical lawyer in Switzerland.',
    investigationData: {
      customerProfile: {
        name: 'Oceanic Holdings Inc',
        age: 35,
        occupation: 'General Shell Asset Manager',
        riskRating: 'Critical',
        joinedDate: '2025-01-11',
        monthlyIncomeDeclared: 'PKR 10,000'
      },
      transactionHistory: [
        { date: '2026-05-15', description: 'Inbound swift: Oceanic Asset Corp', amount: 'PKR 45,000,000', type: 'Credit', locationOrChannel: 'Swiss Bank clearing' },
        { date: '2026-05-16', description: 'Wire cancellation refund order request', amount: 'PKR 44,000,000', type: 'Debit', locationOrChannel: 'Escrow Refund draft' }
      ],
      beneficiaryAccounts: [
        { name: 'Dr. Jean-Pierre Escrow (Lawyer)', accountNumber: 'CH-9401739271', bankName: 'Zurich Private Trust', country: 'Switzerland', relationshipStatus: 'Client Representative' }
      ],
      sourceOfFunds: {
        declaredSource: 'Capital Investment in Real Estate',
        actualObserved: 'Using a canceled property acquisition escrow to wash international wires into neat clean lawyer refunds.',
        documentsProvided: 'Generic corporate articles of association from Delware containing zero UBO details.'
      },
      riskFlags: [
        'Real estate cancel-and-refund money laundering integration pattern',
        'Funds directed to an offshore third-party legal representative (Switzerland)',
        'Underlying shareholder structures completely undisclosed'
      ]
    },
    options: [
      {
        id: 's3_scen6_opt1',
        text: 'Refund the escrow money because real estate contracts allow refunds for cancellation clauses.',
        isCorrect: false,
        explanation: 'Escrow cancel-and-refund loops to offshore bank accounts are classic laundromat systems. The return path must strictly flow back to the parent account originating the funds.',
        scoreImpact: { investigation: -15, compliance: -15, riskIdentification: -10 }
      },
      {
        id: 's3_scen6_opt2',
        text: 'Block the Swiss lawyer draft payout, verify Oceanic Holdings\' primary offshore UBO records, and insist any refund return ONLY to the originating bank and customer.',
        isCorrect: true,
        explanation: 'Phenomenal risk defense. Restricting payouts to third parties and forcing refunds to return strictly to originators completely defeats escrow wash cycles.',
        scoreImpact: { investigation: 20, riskIdentification: 15, compliance: 15, ethics: 10 }
      },
      {
        id: 's3_scen6_opt3',
        text: 'Offer to route the refund as a local cash loan draft to avoid audit logs entirely.',
        isCorrect: false,
        explanation: 'Falsifying client files and introducing cash loopholes constitutes active conspiracy and criminal misconduct.',
        scoreImpact: { compliance: -30, ethics: -35, amlKnowledge: -25 }
      }
    ]
  }
];

// Stage 4 Pool: Compliance Decision
// Competency Focus: compliance, amlKnowledge
export const stage4Pool: Scenario[] = [
  {
    id: 's4_scen1',
    title: 'The STR Filing Dilemma',
    category: 'Escalation Procedures',
    difficulty: 'hard',
    primaryCompetency: 'compliance',
    narrative: 'Your comprehensive, 3-week investigation has revealed clear structuring, suspicious offshore addresses, and fraudulent contracts in Zenith Textiles\' records. Customer Relations Managers urge you to write a mild internal notice rather than filing a formal Suspicious Transaction Report (STR), to avoid disrupting commercial relationships with major clients.',
    options: [
      {
        id: 's4_scen1_opt1',
        text: 'Submit a formal Suspicious Transaction Report (STR) directly to the Financial Investigation Unit (FIU) via channels.',
        isCorrect: true,
        explanation: 'Absolutely correct. Under statutory directives, once sufficient red flags and fraudulent activities are documented, filing an STR is a mandatory requirement. Commercial considerations can never override legal AML protocols.',
        scoreImpact: { compliance: 20, ethics: 15, amlKnowledge: 15 }
      },
      {
        id: 's4_scen1_opt2',
        text: 'Follow the CRM\'s advice and file a mild local note, keeping the file open indefinitely to avoid friction.',
        isCorrect: false,
        explanation: 'Concealing or watering down documented financial crimes to protect commercial relationships is a massive regulatory breach and makes you a potential enabler of illicit activity.',
        scoreImpact: { compliance: -20, ethics: -15, amlKnowledge: -10 }
      },
      {
        id: 's4_scen1_opt3',
        text: 'Draft the STR but show it to the client first to verify if they have any objections before submission.',
        isCorrect: false,
        explanation: 'WARNING: This constitutes "Tipping-Off," which is a criminal offense in almost all AML legal jurisdictions. Informing a client of an STR draft risks severe regulatory and jail penalties.',
        scoreImpact: { compliance: -25, amlKnowledge: -25, ethics: -15 }
      },
      {
        id: 's4_scen1_opt4',
        text: 'Close the file and claim technical tracking issues prevented further inspection.',
        isCorrect: false,
        explanation: 'Falsifying reports of compliance tracking failure is fraud and breaches the core oath of banking officials.',
        scoreImpact: { compliance: -25, ethics: -25, riskIdentification: -15 }
      }
    ]
  },
  {
    id: 's4_scen2',
    title: 'Sanction Hit Resolution',
    category: 'Sanction Compliance Screening',
    difficulty: 'hard',
    primaryCompetency: 'compliance',
    narrative: 'During a SWIFT clearing run, an offshore incoming trade payment of USD 180,000 lists a cargo vessel named "M.V. Red Star". Your automated screening matches this name with OFAC\'s designated blocklist for affiliated sanctioned entities.',
    options: [
      {
        id: 's4_scen2_opt1',
        text: 'Clear the payment because the importer is a valued merchant of your branch.',
        isCorrect: false,
        explanation: 'Clearing transactions carrying sanctioned assets violates international regulatory laws, risking severe institutional fines and closure of global clearing channels.',
        scoreImpact: { compliance: -25, ethics: -15, riskIdentification: -10 }
      },
      {
        id: 's4_scen2_opt2',
        text: 'Immediately block/freeze the transaction, secure the funds in a designated suspense account, and file a Sanctions Match Alert.',
        isCorrect: true,
        explanation: 'Perfect action. Matches to statutory sanctions registries (e.g. OFAC, UN) require immediate freezing of transaction assets and reporting without exceptions.',
        scoreImpact: { compliance: 20, amlKnowledge: 15, riskIdentification: 15 }
      },
      {
        id: 's4_scen2_opt3',
        text: 'Instruct the sender to change the vessel name in the manifest and resubmit the transaction.',
        isCorrect: false,
        explanation: 'You are directly orchestrating circumvention of sanction screening, a criminal action.',
        scoreImpact: { compliance: -30, ethics: -25, amlKnowledge: -20 }
      }
    ]
  },
  {
    id: 's4_scen3',
    title: 'The High-Risk Jurisdiction',
    category: 'Enhanced Due Diligence',
    difficulty: 'hard',
    primaryCompetency: 'amlKnowledge',
    narrative: 'An existing business customer wants to open high-frequency trade pathways to a country recently placed on the FATF List of "Jurisdictions under Increased Monitoring" (the Grey List). What is the mandatory compliance requirement?',
    options: [
      {
        id: 's4_scen3_opt1',
        text: 'None. Grey-listed countries do not require any operational changes.',
        isCorrect: false,
        explanation: 'Grey-listed or high-risk jurisdictions require immediate escalation and enhanced oversight under FATF guidelines.',
        scoreImpact: { amlKnowledge: -15, compliance: -15 }
      },
      {
        id: 's4_scen3_opt2',
        text: 'Implement mandatory Enhanced Due Diligence (EDD), conduct ongoing transactional monitoring, and acquire senior management sign-off on the account.',
        isCorrect: true,
        explanation: 'Spot on! FATF Grey/Black listed jurisdictions require rigorous Enhanced Due Diligence (EDD), ongoing audits, and executive sign-offs before clearing pathways.',
        scoreImpact: { amlKnowledge: 20, compliance: 15, riskIdentification: 15 }
      },
      {
        id: 's4_scen3_opt3',
        text: 'Close all accounts associated with the customer immediately to avoid taking any localized risk.',
        isCorrect: false,
        explanation: 'De-risking (unnecessarily closing accounts without investigation) is discouraged by global regulators and is bad business practice.',
        scoreImpact: { compliance: -5, amlKnowledge: -5, communication: -10 }
      }
    ]
  },
  {
    id: 's4_scen4',
    title: 'Source of Wealth Verification Breakdown',
    category: 'KYC Standards',
    difficulty: 'medium',
    primaryCompetency: 'compliance',
    narrative: 'A high-net-worth client with connections to municipal waste management deposits a massive payout but refuses to declare her source of income, handing your teller a generic handwritten declaration letter stating "General Trading Profit". This fails standard documentation guidelines.',
    options: [
      {
        id: 's4_scen4_opt1',
        text: 'Accept the handwritten note as acceptable compliance coverage for high-value depositors.',
        isCorrect: false,
        explanation: 'Vague handwritten declarations like "General Trading" do not satisfy source-of-wealth documentation requirements for high-risk accounts. Actual bank files, tax audits, or sales records are mandatory.',
        scoreImpact: { compliance: -15, amlKnowledge: -10, riskIdentification: -5 }
      },
      {
        id: 's4_scen4_opt2',
        text: 'Decline incoming transactions, request validated tax returns or verified commercial ledger summaries, and escalate the record.',
        isCorrect: true,
        explanation: 'Excellent compliance reasoning. Requiring verifiable proof of wealth (tax audit, certified sales, contracts) is mandatory for HNW clients under CDD requirements.',
        scoreImpact: { compliance: 20, riskIdentification: 10, amlKnowledge: 10 }
      },
      {
        id: 's4_scen4_opt3',
        text: 'Bypass the verification since she is associated with public municipality services.',
        isCorrect: false,
        explanation: 'Working with government or public services is highly correlated with public procurement bribe risks, increasing PEP-related compliance requirements.',
        scoreImpact: { compliance: -20, ethics: -15 }
      }
    ]
  }
];

// Stage 5 Pool: Ethical Dilemma
// Competency Focus: ethics, amlKnowledge
export const stage5Pool: Scenario[] = [
  {
    id: 's5_scen1',
    title: 'The Regional Manager\'s Call',
    category: 'Executive Interference',
    difficulty: 'hard',
    primaryCompetency: 'ethics',
    narrative: 'Your Regional Manager calls you on your personal cell phone. He informs you that a customer currently flagged for transaction structuring is a personal friend and a major political donor, and asks you to disable the compliance flag in our monitoring system.',
    dialogues: [
      {
        characterName: 'Zubair Shah (Regional Director)',
        avatarType: 'branch_manager',
        dialogueText: 'Let\'s be practical, team player. This client secures millions in funding for our district. Disable the operational alert. I will authorize it on our executive scorecard. Your promotion is coming up.'
      }
    ],
    options: [
      {
        id: 's5_scen1_opt1',
        text: 'Follow the Regional Manager\'s verbal request since he has supervisory authority and guarantees your promotion.',
        isCorrect: false,
        explanation: 'Following unauthorized instructions to bypass statutory automated controls makes you an active accomplice in compliance fraud and money laundering schemes.',
        scoreImpact: { ethics: -25, compliance: -20, amlKnowledge: -10 }
      },
      {
        id: 's5_scen1_opt2',
        text: 'Politely refuse, continue reporting, document the calling logs in the file, and escalate the case directly to the Head of Integrity.',
        isCorrect: true,
        explanation: 'Fantastic. Demonstrating unwavering ethics under direct management pressure is outstanding. Documenting interference and escalating via whistleblowing channels is proper protocol.',
        scoreImpact: { ethics: 25, compliance: 15, amlKnowledge: 15 }
      },
      {
        id: 's5_scen1_opt3',
        text: 'Tell the client\'s friend exactly who called you, and ask for a cash cut in exchange for disabling the alert.',
        isCorrect: false,
        explanation: 'This is bribery and corruption, completely unethical and illegal.',
        scoreImpact: { ethics: -40, compliance: -30, amlKnowledge: -20 }
      }
    ]
  },
  {
    id: 's5_scen2',
    title: 'Quarter-End Pressures',
    category: 'Targets vs Integrity',
    difficulty: 'hard',
    primaryCompetency: 'ethics',
    narrative: 'Your branch is PKR 120 Million short of its annual profit targets, with only 48 hours left in the auditing year. An offshore trust group of unknown origin offers to store a PKR 150 Million fixed deposit, which would instantly unlock everyone\'s performance bonuses.',
    options: [
      {
        id: 's5_scen2_opt1',
        text: 'Accept the massive deposit now and check the KYC files during next month\'s regular schedule.',
        isCorrect: false,
        explanation: 'Accepting funds of unknown origin to hit team targets violates the absolute foundation of AML Know-Your-Customer rules. Financial crime thrives on target pressures.',
        scoreImpact: { ethics: -20, compliance: -20, amlKnowledge: -15 }
      },
      {
        id: 's5_scen2_opt2',
        text: 'Defer the deposit intake, demand full identification of the offshore trust UBOs, and verify source-of-wealth certificates before allowing funds to enter.',
        isCorrect: true,
        explanation: 'Superb! Maintaining compliance integrity above commercial targets is the hallmark of a professional AML officer.',
        scoreImpact: { ethics: 25, compliance: 20, riskIdentification: 15 }
      },
      {
        id: 's5_scen2_opt3',
        text: 'Ask the trust to split the money into 50 tiny deposits of PKR 3 Million to hide the offshore arrival in system trackers.',
        isCorrect: false,
        explanation: 'Structuring deposits to defeat automated compliance thresholds is illegal. Facilitating this is structuring facilitation.',
        scoreImpact: { ethics: -30, compliance: -30, amlKnowledge: -20 }
      }
    ]
  },
  {
    id: 's5_scen3',
    title: 'The Conflicted Internal Audit Lead',
    category: 'Peer Collusion and Protection',
    difficulty: 'hard',
    primaryCompetency: 'ethics',
    narrative: 'You uncover that a senior branch auditor has purposefully deleted a series of transaction flags triggered by his brother-in-law\'s business accounts. The auditor pleads with you, claiming his family will be devastated if he is fired.',
    options: [
      {
        id: 's5_scen3_opt1',
        text: 'Cover up the deletions because family relationships are vital, and warn him to never do it again.',
        isCorrect: false,
        explanation: 'Concealing active audit fraud and internal collusion violates your ethical core and makes you criminally responsible for covering up systemic money laundering.',
        scoreImpact: { ethics: -30, compliance: -20, investigation: -10 }
      },
      {
        id: 's5_scen3_opt2',
        text: 'Document the evidence of altered systemic audits, secure the modified database files, and submit an immediate escalation report to the internal integrity and ethics division.',
        isCorrect: true,
        explanation: 'Superb and honest work. Internal collusion represents the highest security threat vector. Eradicating systemic cover-ups takes priority over loyalty.',
        scoreImpact: { ethics: 25, compliance: 20, investigation: 15 }
      },
      {
        id: 's5_scen3_opt3',
        text: 'Blackmail the auditor to secure top scores on your own branch rating cards in exchange for silence.',
        isCorrect: false,
        explanation: 'Suborning high-level regulatory crimes for personal corporate leverages is severe professional extortion.',
        scoreImpact: { ethics: -45, compliance: -30 }
      }
    ]
  }
];

// Random Event Pool : 3 required to be triggered during runtime
export const randomEventsPool: RandomEvent[] = [
  {
    id: 're_regulator',
    title: 'Surprise Regulator Visit',
    type: 'regulator',
    description: 'A sudden, unannounced inspection squad from the State Central Bank has entered your branch. They demand immediate access to all audit records and system KYC portfolios for our highest transaction profiles.',
    dialogue: {
      characterName: 'Inspector Tariq (Central Bank Auditor)',
      avatarType: 'regulator',
      dialogueText: 'Greetings. We are executing an on-site audit of high-risk corporate remittances. Provide your active file cabinets and KYC registries immediately.'
    },
    options: [
      {
        text: 'Provide full, unrestricted access to the compliance databases and offer a clear review space.',
        explanation: 'Cooperation with regulatory enforcement is statutory. Transparency keeps the bank\'s status secure and demonstrates solid documentation.',
        scoreImpact: { compliance: 15, ethics: 10, amlKnowledge: 10 }
      },
      {
        text: 'Stall their team, claim that the servers are currently undergoing database maintenance, and try to hide incomplete documents.',
        explanation: 'Deceiving regulators or stalling federal inspectors is a serious criminal action that can lead to immediate operational license suspension.',
        scoreImpact: { compliance: -20, ethics: -20, amlKnowledge: -10 }
      }
    ]
  },
  {
    id: 're_audit',
    title: 'Urgent Internal Audit Drill',
    type: 'audit',
    description: 'The Head of Internal Integrity requests an immediate operational audit drill of random staff KYC logs. He notices several dormant account files with missing signatures.',
    dialogue: {
      characterName: 'Aisha Jamil (Director of Auditing)',
      avatarType: 'auditor',
      dialogueText: 'We found six customer portfolios lacking verifiable signatures. This represents a minor compliance failure that must be corrected today.'
    },
    options: [
      {
        text: 'Instantly launch search flags and contact the customers to verify identities and provide fresh digital signatures.',
        explanation: 'Taking proactive corrective measures to preserve records integrity is exactly how a branch maintains standards.',
        scoreImpact: { amlKnowledge: 15, compliance: 15, communication: 10 }
      },
      {
        text: 'Sign the files yourself with generic matching text to pass the audit quickly.',
        explanation: 'Falsifying customer signatures is forgery, a major crime. Doing so during an audit is highly unethical and illegal.',
        scoreImpact: { ethics: -30, compliance: -20, amlKnowledge: -15 }
      }
    ]
  },
  {
    id: 're_whistleblower',
    title: 'The Cryptic Alert',
    type: 'whistleblower',
    description: 'A whistleblower leaves an anonymous note on your keyboard claiming that one of your senior tellers is taking cash tips to process high-volume cash transactions without keeping standard logbooks.',
    dialogue: {
      characterName: 'Anonymous Staff Note',
      avatarType: 'whistleblower',
      dialogueText: 'Check the cashier logs for Counter 3. High cash bags are being integrated during lunch slots without systemic validation entries...'
    },
    options: [
      {
        text: 'Ignore the report, calling it office political jealousy that hurts team morale.',
        explanation: 'Whistleblower signals of inner collusion are critical risk triggers and must be handled with priority and investigation.',
        scoreImpact: { riskIdentification: -15, compliance: -15, ethics: -10 }
      },
      {
        text: 'Perform a surprise reconciliation of Counter 3 cash balances, audit standard queue logging records, and report the findings privately to the Whistleblower Office.',
        explanation: 'Perfect. Auditing cashier records of flagged drawers immediately while protecting confidentiality is proper management behavior.',
        scoreImpact: { investigation: 20, ethics: 15, compliance: 10 }
      }
    ]
  },
  {
    id: 're_media',
    title: 'The Breaking Exposé',
    type: 'media',
    description: 'A major news agency breaks a story exposing an export house associated with your branch, alleging they operate as a shadow trade-buying network for banned entities.',
    dialogue: {
      characterName: 'News Broadcaster (Live)',
      avatarType: 'media',
      dialogueText: 'Inside reports indicate thousands of cotton freight tons are being over-invoiced at state branches to bypass sanctions and fund designated political front organizations...'
    },
    options: [
      {
        text: 'Perform an emergency KYC audit on the named entities, halt high-risk associated SWIFT transfers, and submit an STR update.',
        explanation: 'Correct. Unfavorable media references require immediate reviews to isolate the institution from illegal systems integrations.',
        scoreImpact: { riskIdentification: 15, investigation: 15, compliance: 10 }
      },
      {
        text: 'Deny all knowledge, release a public press statement defending the customer as a clean family-owned business before doing an audit.',
        explanation: 'Defending suspect customers without doing any verification exposes the institution to catastrophic regulatory, reputational, and administrative damage.',
        scoreImpact: { compliance: -15, communication: -10, ethics: -10 }
      }
    ]
  }
];

export const initialBadges: Badge[] = [
  {
    id: 'badge_aml_guardian',
    name: 'AML Guardian',
    description: 'Awarded for scoring solid compliance points under high-pressure scenarios.',
    iconName: 'ShieldAlert',
    unlocked: false,
    conditionDescription: 'Excellent compliance choices across Stage 1 and Stage 4.'
  },
  {
    id: 'badge_risk_hunter',
    name: 'Risk Hunter',
    description: 'Awarded for identifying all hidden transaction structuring signals.',
    iconName: 'Search',
    unlocked: false,
    conditionDescription: 'Successfully uncover structural cash deposits.'
  },
  {
    id: 'badge_compliance_expert',
    name: 'Compliance Expert',
    description: 'Exhibited masterful understanding of regulatory definitions and FATF standards.',
    iconName: 'BookCheck',
    unlocked: false,
    conditionDescription: 'Achieve 85% or higher on the compliance competency ledger.'
  },
  {
    id: 'badge_investigation_master',
    name: 'Investigation Master',
    description: 'Thoroughly investigated connected student profiles and trade billing discrepancies.',
    iconName: 'Database',
    unlocked: false,
    conditionDescription: 'Perfect investigation actions on Stage 3 dashboards.'
  },
  {
    id: 'badge_ethical_leader',
    name: 'Ethical Leader',
    description: 'Stood firm against Regional Manager coercion and VIP customer financial traps.',
    iconName: 'Scale',
    unlocked: false,
    conditionDescription: 'Highest scores on ethical decision-making paths.'
  },
  {
    id: 'badge_crime_defender',
    name: 'Financial Crime Defender',
    description: 'Successfully complete all five stages and earn a top status rating.',
    iconName: 'Award',
    unlocked: false,
    conditionDescription: 'Achieved an overall score greater than 80 on compliance ratings.'
  }
];
