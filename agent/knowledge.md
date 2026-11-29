# IT and workplace policy knowledge (GitLab Handbook extract)

Compiled 2026-11-28 from a local copy of the GitLab Handbook. Each section has a "Source:" line giving the published page. Cite that link.

# Lost devices and security incidents

## Reporting an Incident

Source: https://handbook.gitlab.com/handbook/security/#reporting-an-incident

If an urgent security incident has been identified or you suspect an incident may have occurred, please refer to [Engaging the Security Engineer On-Call](https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/).  Examples include, but are not limited to:

- Lost or stolen devices
- Leaked credentials
- Endpoint compromise or infection
- Exposure of sensitive GitLab data

GitLab provides a `panic@gitlab.com` email address for team members to use in situations when Slack is inaccessible and immediate security response is required.

This email address is only accessible to GitLab team members and can be reached from their gitlab.com or personal email address as listed in Workday. Using this address provides an excellent way to limit the damage caused by a loss of one of these devices.

Additionally if a GitLab team member experiences a personal emergency the People Group also provides an [emergency contact email](https://handbook.gitlab.com/handbook/people-group/#in-case-of-emergency).

## Engaging the Security Engineer On-Call

Source: https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/

### Engaging the Security Engineer On-Call: Overview

Source: https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/

The [Security Incident Response Team (SIRT)](https://handbook.gitlab.com/handbook/security/security-operations/sirt/) is on-call [24/7/365](https://handbook.gitlab.com/handbook/engineering/infrastructure-platforms/incident-management/on-call/#security-team-on-call-rotation) to assist with any security incidents. This handbook provides guidance to help identify the scope and severity of a potential security incident, followed by instructions on how to engage the Security Engineer On-Call (SEOC) if needed.

Information about SIRT responsibilities and incident ownership is available in the [SIRT On-Call Guide](https://handbook.gitlab.com/handbook/security/security-operations/secops-oncall/).

### Engaging the Security Engineer On-Call: Incident Severity

Source: https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/

Before engaging the SEOC, please review [our severity levels](https://handbook.gitlab.com/handbook/security/security-operations/sirt/severity-matrix/) to ensure that the incident has been assigned the appropriate level of response.

For phishing related issues, see the [phishing](https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/#phishing) section below. For other non-urgent issues, see the [low severity issues](https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/#low-severity-issues) section.

Note: Additional information on Recovery Time Objective (RTO) and Recovery Point Objective (RPO) is available on the [BCP Handbook page](https://handbook.gitlab.com/handbook/business-technology/entapps-documentation/policies/gitlab-business-continuity-plan/)

The following items are out of scope for SIRT and should be escalated to the respective teams mentioned below:

- **Vulnerability reports and HackerOne**: please escalate to [Application Security](https://handbook.gitlab.com/handbook/security/engaging-with-security/#vulnerability-reports-and-hackerone)
- **Abuse reports and DMCA notices**: please escalate to [Trust & Safety](https://handbook.gitlab.com/handbook/security/security-operations/trustandsafety/)
- **General Customer Inquiries**: please escalate to [Field Security](https://handbook.gitlab.com/handbook/security/security-assurance/field-security/)

### Engaging the Security Engineer On-Call: Low Severity Issues

Source: https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/

For general Q&A, GitLab Security is available in the `#security_help` channel in GitLab Slack.

For low severity, non-urgent issues, [SIRT](https://handbook.gitlab.com/handbook/security/security-operations/sirt/) can be reached by using the `@sirt-members` handle in Slack, `@sirt-oncall` to specifically request the Security Engineer On-call (SEOC) or by requesting the incident form link, using the `/security` slash command in Slack. (Note: this command does not work inside Slack threads)

Please be advised the SLA for Slack mentions is **6 hours** on business days.

### Engaging the Security Engineer On-Call: Phishing

Source: https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/

If you suspect you've received a phishing email and have not engaged with the sender, please see: [What to do if you suspect an email is a phishing attack](https://handbook.gitlab.com/handbook/security/security-assurance/governance/phishing/#what-to-do-if-you-suspect-an-email-is-a-phishing-attack).

If you have engaged a phisher by replying to an email, clicking on a link, have sent and received text messages, or have purchased goods requested by the phisher, please [engage the SEOC](https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/#engage-the-security-engineer-on-call).

### Engaging the Security Engineer On-Call: Engage the Security Engineer On-Call

Source: https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/

If you have identified a security incident or you need immediate assistance from the SIRT:

- **Slack**: use the `/security` slash command

The Slack command triggers SIRT's Escalation Workflow. You will be sent a link to file a security incident using a Tines webform. This form asks questions about the incident that help the SIRT automatically determine the *severity*. You can optionally choose to send a page (Severity 1 & 2).

For more information on how the form is processed and labels are assigned, consult SIRT's [Security Incident Severity Matrix](https://handbook.gitlab.com/handbook/security/security-operations/sirt/severity-matrix/).

The workflow uses your answers to create an investigation, where the SEOC will determine if it needs to be escalated into an incident. Please provide as many details as possible when answering the open questions to aid the SEOC in their investigation.

For small requests like an indication if something is a security issue, questions on ongoing incidents or SIRT FYIs, team members can use the Slack handle:

- `@sirt-oncall`

This tags the current on call engineer.

If the security incident prevents you from accessing Slack:

- **Email**: send an email with a brief description of the issue to `panic@gitlab.com`

If paged, the SEOC will typically respond within **15 minutes** and may have questions which require synchronous communication from the incident reporter. It is important when paging the SEOC that the incident reporter be prepared and available for this synchronous communication in the initial stage of the incident response.

## GitLab Internal Acceptable Use Policy

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

### GitLab Internal Acceptable Use Policy: Purpose

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

This policy specifies requirements related to the use of GitLab computing resources and data assets by GitLab Team Members so as to protect our customers, Team Members, contractors, company, and other partners from harm caused by both deliberate and inadvertent misuse. Our intention in publishing this policy is to outline information security guidelines intended to protect GitLab assets.

It is the responsibility of every member of our Community to interact with GitLab computing resources and data in a secure manner and to that end we provide the following acceptable use standards related to computing resources, company and customer data, mobile and tablet devices, and removable and external media storage devices.

### GitLab Internal Acceptable Use Policy: Scope

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

This policy applies to all GitLab Team Members, contractors, advisors, and contracted parties interacting with GitLab computing resources and accessing company or customer data.

### GitLab Internal Acceptable Use Policy: Roles & Responsibilities

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

| Role  | Responsibility |
|-----------|-----------|
| GitLab Team Members | Responsible for following the requirements in this procedure |
| Security, Legal and PeopleOps | Responsible for implementing and executing this procedure |
| Security, Legal and PeopleOps (Code Owners) | Responsible for approving significant changes and exceptions to this procedure |

### GitLab Internal Acceptable Use Policy: Procedure

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

#### GitLab Internal Acceptable Use Policy: Acceptable Use and Security Requirements of Computing Resources at GitLab

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

GitLab-managed assets are provided to conduct GitLab business, with consideration given for limited personal use subject to any conflicting statements contained in any individual employment contracts or agreements. Our company uses global electronic communications and resources as routine parts of our business activities. Personal and professional use of GitLab-managed assets are subject to security monitoring and protection, unless prohibited under the local laws of a respective Team Member's jurisdiction. It is essential that electronic resources used to perform company business are protected to ensure that these resources are accessible for business purposes and operated in a cost-effective manner, that our company's reputation is protected, and that we minimize the potential for legal risk.

Those receiving GitLab-provided assets are responsible for exercising good judgment when using GitLab-managed computers and accessing GitLab-managed data.

As per the [onboarding issue procedures](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/onboarding.md) outlined in our handbook, evidence of device encryption and device serial number must be provided to IT Ops prior to the completion of onboarding period.

We are currently using [Fleet](https://handbook.gitlab.com/handbook/security/corporate/systems/macos/) as our endpoint management solution for Mac laptops. All macOS laptops procured by GitLab will come configured with Fleet. GitLab Team Members procuring and expensing Mac Laptops will require their Mac to be [enrolled in Fleet](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/) as part of their [Day 1 Security tasks](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/onboarding.md#day-1-getting-started-accounts-and-paperwork). Upon their discretion, CorpSec may install additional security tools via Fleet.

We are currently using [Fleet](https://internal.gitlab.com/handbook/security/corporate/tooling/fleet/) as our endpoint management solution for Linux laptops. GitLab Team Members using a Linux laptop must enroll their device in Fleet as part of their [Day 1 Security tasks](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/onboarding.md#day-1-getting-started-accounts-and-paperwork). Once a device is enrolled, Fleet automatically installs and continuously enforces the required security tooling, including Endpoint Detection and Response (EDR). See the [Linux Desktop OS](https://handbook.gitlab.com/handbook/security/corporate/systems/linux/) page for the full list of Linux endpoint requirements. Upon their discretion, CorpSec may install additional security tools via Fleet.

GitLab issued assets are company property and must be treated with care and respect. If applying stickers to company assets:

- Ensure all content is professional and appropriate for a workplace environment
- Do not apply stickers that could damage the device or interfere with its operation
- Do not cover ventilation ports, fans, or other functional elements
- Do not apply anything to the screen or areas that could obstruct the screen when closed

#### GitLab Internal Acceptable Use Policy: Security and Proprietary Information

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

All GitLab data is categorized and must be handled in accordance with the [Data Classification Standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/data-classification-standard/). All computing assets that connect to any part of the GitLab network, or 3rd party services that are used by GitLab, must comply with the applicable standards.

#### GitLab Internal Acceptable Use Policy: Customer Support Data Exception

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

While access to RED data on non-approved systems is generally prohibited as outlined in the GitLab [Data Classification Standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/data-classification-standard/), a limited exception exists for team members providing technical support to customers.

Team members are permitted to migrate RED classified customer data to their GitLab-managed laptops solely for the purposes of providing customer support services. This exception is subject to the following requirements:

- Data migration is only permitted for active customer support cases
- Customer data must be promptly deleted immediately upon resolution of the support case
  - On macOS, this must include emptying the Trash, or using the `rm` command-line utility (which skips the Trash).
- All data handling activities must be logged and documented within the ZenDesk ticket

Important: Migrating customer data to local machines is prohibited for all other business operations outside of providing customer support. Team members requiring similar data access for other purposes must follow the [Security and Technology Policy Exception Process](https://handbook.gitlab.com/handbook/security/security-and-technology-policy-exception/#exceptions) or contact the Security or Privacy teams with questions before proceeding.

#### GitLab Internal Acceptable Use Policy: Open source libraries

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Open Source libraries are allowed under this policy if its use complies with the pre-approved or approval requirements captured in the [Product Legal Handbook](https://handbook.gitlab.com/handbook/legal/product/#using-open-source-software).

#### GitLab Internal Acceptable Use Policy: Freeware, Browser Extensions, Add-ons, and Plugins

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Individual Use Software (freeware, add-ons and plugins) is permitted, with the exception of unauthorized Google Workspace Integrations and Chrome Extensions. Individual Use Software is subject to retroactive removal at any time by IT, Legal and Security when it is deemed unsafe or insecure.

Authorized Google Workspace Integrations and other approved Individual Use Software can be found on the [Pre-Approved Individual-Use Software](https://internal.gitlab.com/handbook/finance/procurement/pre-approved-individual-use-software/) list and are permitted for use subject to any "Notes and Restrictions" for each respective Pre-Approved software offering.

To request approval for new Individual Use Software, please follow the [Individual Use Software](https://handbook.gitlab.com/handbook/finance/procurement/individual-use-software/) request process.

In order to abide by the [SAFE Framework](https://handbook.gitlab.com/handbook/legal/safe-framework/), to preempt third party processing of company data under permissive individual use licensing terms, or to prevent Team Member misuse of certain Third Party Software features, IT, Legal, Privacy and Security will generally err on the side of disallowing exceptions to enterprise level software, particularly if there is an enterprise option already in our [Tech Stack Applications](https://handbook.gitlab.com/handbook/business-technology/tech-stack-applications/) that achieves a similar purpose.

#### GitLab Internal Acceptable Use Policy: Unacceptable Use

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Team Members and contractors may **not** use GitLab-managed resources for activities that are illegal or prohibited under applicable law, no matter the circumstances.

Security requirements for GitLab production and corporate environments and on GitLab-managed assets must not be disabled without security approval via the [Information Security Policy Exception Management Process](https://handbook.gitlab.com/handbook/security/controlled-document-procedure/#exceptions).

##### GitLab Internal Acceptable Use Policy: Unacceptable System and Network Activities

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Prohibited system and network activities include, but are not limited to, the following:

- Violations of the rights of any person or company protected by copyright, trade secret, patent or other intellectual property, or similar laws or regulations.
- Unauthorized copying, distribution, or use of copyrighted material.
- Exporting software, technical information, encryption software, or technology in violation of international or national export control laws.
- Intentional introduction of malicious programs into GitLab networks or any GitLab-managed computing device.
- Intentional misuse of any GitLab-managed computing device or GitLab networks (e.g. for cryptocurrency mining, botnet control, etc.).
- Sharing your credentials for any GitLab-managed computer or 3rd party service that GitLab uses with others, or allowing use of your account or a GitLab-managed computer by others. This prohibition does not apply to single-sign-on or similar technologies, the use of which is approved.
- Using a GitLab computing asset to procure or transmit material that is in violation of sexual harassment policies or that creates a hostile workplace.
- Making fraudulent offers of products, items, or services originating from any GitLab account.
- Intentionally accessing data or logging into a computer or account that the Team Member or contractor is not authorized to access, or disrupting network communication, computer processing, or access.
- Executing any form of network monitoring that intercepts data not intended for the Team Member's or contractor's computer, except when troubleshooting networking issues for the benefit of GitLab.
- Attempting to bypass, modify, disable or tamper with security controls or logs.
- Attempting to uninstall security controls without prior approval from a Security manager
- Circumventing user authentication or security of any computer host, network, or account used by GitLab.
- Tunneling between network segments or security zones (e.g., `gprd`, `gstg`, `ops`, `ci`, `ngrok`), except when troubleshooting issues for the benefit of GitLab.
- Given the potential sensitivity of the data contained in screenshot images, the use of tools that capture and share screenshots to hosted sites online is prohibited without the explicit approval of the Security and Legal Departments.  Screenshots should be stored locally or within Google drive folders associated with your GitLab.com account. Access to these drives and files should be managed in accordance with our [Access Management policy](https://handbook.gitlab.com/handbook/security/security-and-technology-policies/access-management-policy/), and handled according to our [Data Classification Standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/data-classification-standard/). Tools such as [Lightshot](https://app.prntscr.com/en/index.html), where upload functionality cannot be disabled and could result in inadvertent uploads, should not be used.
- The use of high risk remote administration tools, such as TeamViewer and AnyDesk, which are [commonly used by attackers](https://attack.mitre.org/techniques/T1219/) to gain and remotely control systems.
- Tools that emulate another operating system or create compatibility layers such as [WINE](https://www.winehq.org/)
- The use of torrent or other P2P software on GitLab computing assets.

##### GitLab Internal Acceptable Use Policy: Unacceptable Email and Communications Activities

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Forwarding of confidential business emails or documents to personal external email addresses is prohibited. Automated forwarding of emails from a team member account is also prohibited.

> Note: GitLab may retrieve messages from archives and servers without prior notice if GitLab has sufficient reason to do so. If deemed necessary, this investigation will be conducted with the knowledge and approval of the Security, People Business Partners, and Legal Departments.

In addition to following the [Team Member Social Media Policy](https://handbook.gitlab.com/handbook/marketing/team-member-social-media-policy/), when utilizing social media think about the effects of statements that you make. Keep in mind that these transmissions are permanent and easily transferable, and can affect our company's reputation and relationships with Team Members and customers. When using social media tools like blogs, Facebook, Twitter or wikis, ensure that you do not make comments on behalf of GitLab without proper authorization. Also, you must not disclose our company's confidential or proprietary information about our business, our suppliers, or our customers.

#### GitLab Internal Acceptable Use Policy: Return of GitLab-Owned Assets

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

All GitLab-owned computing resources must be [returned](https://handbook.gitlab.com/handbook/people-group/offboarding/#returning-property-to-gitlab) upon separation from the company.  Notwithstanding anything contrary in the [Laptop Buy Back Policy](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-buybacks) or the [Offboarding Tasks](https://handbook.gitlab.com/handbook/people-group/offboarding/#managing-the-offboarding-tasks), Team Members must return any GitLab-Owned Assets -- irrespective of their valuation -- if they are specifically requested to do so either during their tenure with GitLab or upon offboarding. In cases of investigation, misconduct, termination for cause or any violation of [GitLab's Code of Business Conduct & Ethics](https://ir.gitlab.com/governance/governance-documents/default.aspx), a team member has no right to retain GitLab-owned computing equipment.

#### GitLab Internal Acceptable Use Policy: Bring-Your-Own-Device (BYOD)

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

As a general rule, non-company devices are not permitted to access company assets. While there are some exceptions listed below, access to RED classified data, as defined by the [GitLab Data Classification Standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/data-classification-standard/), is still prohibited.

The exceptions are as follows:

##### GitLab Internal Acceptable Use Policy: Personal Mobile Phone and Tablet Usage

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

All personal mobile computing devices used to access GitLab-managed data, including but not limited to email and GitLab.com, must be passcode-enabled. 2FA will be enforced by the Security team for all employee and contractor GitLab.com and Google Workspace accounts. Mobile computing best practices dictate that these devices should be running the latest version of the operating system available, and all new patches applied. For assistance with determining the suitability of your mobile device, please contact the Security Team.

##### GitLab Internal Acceptable Use Policy: Unable to Use Company Laptop

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

For new employees who have not received a company laptop, there are [exception processes](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/#exception-processes) for using non-company devices.

The same exception processes apply in the case of a corporate laptop being unavailable or unusable due to loss, theft or disrepair. See [lost or stolen procedures](https://handbook.gitlab.com/handbook/security#reporting-an-incident) for additional information. You must open [a Policy Exeption Request](https://gitlab.com/gitlab-com/gl-security/security-assurance/sec-compliance/exceptions/issues/new?issuable_template=exception_request). While the exception processes are considered a temporary solution, you still need to make sure the non-company system meets [basic configuration standards](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security), and a Microsoft Windows system is still not allowed access under any circumstances.

Do not sign in to any GitLab related accounts using public computers, such as library or hotel kiosks.

#### GitLab Internal Acceptable Use Policy: Mobile Messaging

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

All GitLab-related conversations need to take place in Slack. It is strongly recommended that the official Slack application, or Slack web application, are used for mobile messaging. Downloads are available for [iOS](https://apps.apple.com/us/app/slack/id618783545) and [Android](https://play.google.com/store/apps/details?id=com.Slack). While it may be more convenient to use an integrated chat application that puts all of your conversations in one place, the use of these applications can unintentionally lead to work-related conversations crossing platforms, or being sent to external contacts. The use of Slack for all work communications assists with our security and compliance efforts. For example, in the case of an incident response issue, it may be necessary to review a conversation to understand the order in which events occurred, or to provide evidence that the chain of custody has been maintained for forensic evidence during a handoff.

For [video calls](https://handbook.gitlab.com/handbook/communication/#video-calls), and as a back-up to Slack, we prefer Zoom. Zoom chats are an acceptable alternative to Slack when in a video call. If the conversation is interesting to others or may be needed for a retrospective, consider recording the call.

#### GitLab Internal Acceptable Use Policy: Use of External Media on Company Assets

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

The use of removable and external storage devices such as USB flash drives and external backup drives on company-managed devices is not allowed and is blocked by default. An exception request may be opened [here](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/issues/new?issuable_template=usb_exception) if there is a business need for the use of an external storage device. Corporate Security will coordinate with requestors to determine the most suitable encryption-enabled device and configure encryption and password protection.

As a reminder, Red Data may not be transmitted from an approved Red data source to any other systems or solutions without first obtaining approval from the Privacy and Security teams. Please refer to GitLab's [Data Classification Standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/data-classification-standard/) for further details.

#### GitLab Internal Acceptable Use Policy: Use of file sharing services other than GitLab's Google Drive

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Creating an account or using for backup/redundancy purpose a file sharing service other than GitLab's Google Drive is prohibited. For sharing GitLab-related files with those external to GitLab, an exception must be granted. To obtain an exception create an [access request](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/access-requests/) outlining the business case, and do not proceed until the exception has been granted.

When creating an account with and using a file sharing service other that Google Drive, Team Members must:

- Where available, use the `Sign in with Google` single sign-on option using a GitLab Google Workspace account, rather than creating an account using a GitLab (or other provider) email address and password.
- Only upload files directly to shared folders created by those external to GitLab and do not upload files to the personal area of the file sharing service.
- Remove all files and close the account when the file sharing service is no longer needed.

#### GitLab Internal Acceptable Use Policy: Lost or Stolen Procedures

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

GitLab provides a `panic@gitlab.com` email address and a [lost or stolen procedure](https://handbook.gitlab.com/handbook/security#reporting-an-incident) for team members to use in situations that require an immediate security response. Should a team member lose a device such as a thumb drive, Yubikey, mobile phone, tablet, laptop, etc. that contains their credentials or other GitLab-sensitive data, they should send an email to `panic@gitlab.com` right away. When the production and security teams receive an email sent to this address it will be handled immediately. Using this address provides an excellent way to limit the damage caused by a loss of one of these devices.

GitLab reserves the right to request documentation of the theft and/or a related police report in the case of a stolen laptop.

#### GitLab Internal Acceptable Use Policy: Policy Compliance

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Compliance with this policy will be verified through various methods, including but not limited to, automated reporting, audits, and feedback to the policy owner.

Any Team Member or contractor found to be in violation of this policy may be subject to disciplinary action, up to and including termination of employment, or contractual agreement.

#### GitLab Internal Acceptable Use Policy: Consultations

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

To consult with the Security Team create an issue in the [Security Compliance tracker](https://gitlab.com/gitlab-com/gl-security/security-assurance/team-commercial-compliance/compliance/issues).

### GitLab Internal Acceptable Use Policy: Exceptions

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

Exceptions to this policy must be approved by Security, Legal and PeopleOps Departments.

- [Onboarding Issue](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/onboarding.md)
- [Data Classification Standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/data-classification-standard/)
- [Asset return procedure](https://handbook.gitlab.com/handbook/people-group/offboarding/#returning-property-to-gitlab)
- [Lost or stolen asset procedure](https://handbook.gitlab.com/handbook/security#reporting-an-incident)

### GitLab Internal Acceptable Use Policy: References

Source: https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/

- GitLab's [Community Code of Conduct](https://about.gitlab.com/community/contribute/code-of-conduct/) applies to all members of the GitLab community

# Laptops and devices

## GitLab IT Onboarding 101

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

### GitLab IT Onboarding 101: Welcome To GitLab

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

Congratulations on joining GitLab! This page is dedicated to the IT onboarding experience, here at GitLab we use many applications and the latest hardware to enable you to complete your work to the best of your ability! While it may seem a little bit overwhelming at the start, we are here to make the process as easy as possible!

> **IMPORTANT**: You will not have access to your work Mac until your start date. On your start date, please follow this guide.

### GitLab IT Onboarding 101: Table of Contents

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

1. [Activate Your Okta Account](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#activate-your-okta-account)
1. Set up your computer:
   - [Mac Setup](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#mac-setup)
   - [Linux Setup](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#linux-setup)
1. [Set Up Okta Verify on Mac](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#set-up-okta-verify-on-mac)
1. [Google Account Setup](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#google-account-setup)
1. [Access GitLab Email and GitLab.com](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#access-gitlab-email-and-gitlabcom)

### GitLab IT Onboarding 101: Activate Your Okta Account

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

You will receive an Okta activation email in your personal email. This is the first step to gaining access to GitLab's systems.

1. On a mobile device, check your personal email for an Okta activation email.
1. Click the link in the email to set your password and configure Okta Verify on your mobile device.
1. After setting up your account, your browser will redirect to the Okta dashboard.

> **IMPORTANT**: Either Okta Verify or an enrolled FIDO2 key (like a YubiKey) is required to set up your GitLab-managed Mac. Make sure either is set up during your Okta account onboarding.

### GitLab IT Onboarding 101: Mac Setup

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

> **IMPORTANT**: If the **Device Management** screen does not show up during setup, please follow the [manual enrollment](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#manual-mac-setup) steps to enroll your device in MDM.

Keep your Mac plugged in and connected to a stable internet connection until setup is complete.

1. Power on your GitLab-managed Mac.
1. Select your country or region.\
   
1. On the **Transfer Your Data to This Mac** screen, select **Set up as new**.\
   
1. Choose accessibility options, or click **Not Now**.\
   
1. Select your Wi-Fi network.\
   
1. On the **Device Management** screen, wait for the enrollment profile to load, then click **Enroll**.\
   
1. Sign in to Okta when prompted. Use the password you created during Okta account activation.\
   
1. On the **Verify it's you with a security method** screen, select either **Get a push notification** (Okta Verify) or **Security Key or Biometric Authenticator** (for example, a YubiKey), then complete the verification.\
   
1. The Mac enrolls in MDM and installs required settings. When that finishes, setup moves on to account creation.
1. Set up your computer account. Your full name and username are automatically prefilled. Create a password for your local Mac account that meets the [GitLab Password Standards](https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/#password-requirements). You can use the same password as your Okta password.\
   
1. Choose your look: **Light**, **Dark**, or **Auto**.
1. Enable Location Services.\
   
1. Set up Touch ID when prompted.\
   
1. Once you land at the desktop, GitLab's onboarding app (Exit0) opens the **Set up your Mac** window. Click **Start setup**, or wait 10 seconds for it to start on its own. It installs your core apps (Google Chrome, Slack, etc.), applies required settings, and verifies security compliance before use.
1. When the **You're all set!** screen appears, setup is finished. If FileVault full disk encryption is already enabled, your Mac is ready to use. If FileVault is not enabled, you will be prompted to restart the Mac in order to enable it. Click **Restart** or wait for the 60-second countdown, then log back in with your local Mac account password.

If setup stops or shows an error, email it-help@gitlab.com from your personal email address.

#### GitLab IT Onboarding 101: Manual Mac Setup

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

Manual enrollment is only for Macs that cannot use automated enrollment, such as a Mac that was not purchased through GitLab's authorized vendors. Manually enrolling Macs should be a last resort and is not considered a standard process. If you live in a country where GitLab is not able to ship a Mac to you, email it-help@gitlab.com to confirm it's the right option.

Before you begin, make sure your Mac is running macOS 15 or later and you can sign in to it with an administrator account.

1. Email it-help@gitlab.com and ask for access to manual Mac enrollment. IT adds you to the Okta group for manual enrollment and lets you know when it's done.
1. On your Mac, open Safari. Google Chrome isn't installed yet.
1. Sign in to the [Okta dashboard](https://gitlab.okta.com).
1. Click the **Fleet macOS Manual Enrollment** tile. It opens the Fleet enrollment page.
   
1. Sign in to Okta again when prompted.
1. On the **How to turn on MDM on your Mac** page, make sure **Company-owned** is selected, then click **Download**. If Safari asks to allow downloads, click **Allow**. When you see **Profile Downloaded**, click **OK**.
1. Choose **Apple menu** > **System Settings**, then select **General** > **Device Management**. Double-click the **GitLab enrollment** profile.\
   
1. Click **Install...**, then click **Install** to confirm.\
   
1. Wait a few minutes for GitLab's onboarding app to open the **Set up your Mac** window. Keep your Mac plugged in and connected to the internet.

From there, setup is the same as automated enrollment. Continue with the **Set up your Mac** and **You're all set!** steps in [Mac Setup](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#mac-setup), then [set up Okta Verify](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#set-up-okta-verify-on-mac).

If enrollment fails, email it-help@gitlab.com.

### GitLab IT Onboarding 101: Linux Setup

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

Follow the [Linux Desktop OS Setup Guide](https://handbook.gitlab.com/handbook/security/corporate/systems/linux/setup/) to set up and enroll your Linux laptop.

### GitLab IT Onboarding 101: Set Up Okta Verify on Mac

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

Okta Verify is installed automatically during Mac setup and is the primary way to authenticate to apps used at GitLab. The easiest way to set it up is to import the Okta Verify account from your mobile device.

Before you begin:

- Keep your mobile device near your Mac, with Bluetooth turned on for both.
- Open Okta Verify on your mobile device and make sure your GitLab account shows no warnings or errors.

1. Open **Okta Verify** on your Mac.
1. On the **Welcome to Okta Verify** window, click **Import account**.\
   
1. On your mobile device, open Okta Verify, tap your GitLab account, tap **Export account**, then tap **Allow**. Your mobile device shows a QR code and an 8-character code.
1. On your Mac, enter the 8-character code and click **Continue**. Okta ends the Bluetooth connection after 5 minutes, so start again if the code expires.\
   
1. Your Mac shows a 6-digit PIN. Enter it in Okta Verify on your mobile device. Never enter a PIN that someone else gives you.
1. Enable Touch ID when prompted.

If you don't have Okta Verify on a mobile device, click **Get started** instead of **Import account**. Make sure the sign-in URL is `gitlab.okta.com`, click **Next**, and sign in with your Okta username, password, and security method.

### GitLab IT Onboarding 101: Google Account Setup

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

1. Open Google Chrome. On the **Sign in to Chrome** window, click **Sign In**.\
   
1. Enter your GitLab email address and click **Next**.\
   
1. Chrome opens the GitLab Okta sign-in. On the **Verify it's you with a security method** screen, select **Use Okta FastPass**. On Linux, select **Security Key or Biometric Authenticator** instead.\
   
1. The first time you sign in, Google shows the Google Workspace terms. Click **Agree**.
1. On the Google **Verify it's you** screen, check that your GitLab email address is shown and click **Continue**.\
   
1. On the **This profile will be managed** screen, click **Continue**.
1. If Chrome asks **What would you like to do with your existing profile data?**, select **Create a new profile for work without my existing data** and click **Confirm**.\
   

### GitLab IT Onboarding 101: Access GitLab Email and GitLab.com

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

1. Access your GitLab email by clicking **Google Workspace Mail** from the Okta dashboard, or go to <https://mail.google.com>.
1. Check your GitLab email for an email titled "**Welcome to GitLab Onboarding, `yourname`!**".
1. Follow the instructions in the email to set up your GitLab.com account and access your Onboarding Issue.

#### GitLab IT Onboarding 101: Congratulations

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

You have completed the initial setup process for your GitLab accounts and computer. If you encounter any issues, please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### GitLab IT Onboarding 101: Need Help?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/

If you need help setting up your Mac, email it-help@gitlab.com. If you can't access your GitLab email yet, send it from your personal email address.

## GitLab Linux Onboarding 101

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

### GitLab Linux Onboarding 101: Welcome to the GitLab Linux Community

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

Linux is available as an alternative to macOS, but is not encouraged due to limited support. By choosing Linux, you accept full responsibility for maintaining your environment and understand that IT does not provide support.

We expect Linux users to be familiar with the platform and self-sufficient in setting up their work environments while staying compliant with our security policies. This guide addresses common issues encountered when setting up new machines.

>**NOTE**: We do not provide in-depth technical support for Linux, but we can assist with Okta login issues. The #linux Slack channel is available for exchanging tips and tricks, but it is not an official helpdesk resource.

### GitLab Linux Onboarding 101: Table of Contents

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

1. [Before You Begin](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/#before-you-begin)
1. [Security Requirements](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/#security-requirements)
1. [Initial Installation and Disk Encryption](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/#initial-installation-and-disk-encryption)
1. [Initial Okta Login](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/#initial-okta-login)
1. [Device Management and Endpoint Security](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/#device-management-and-endpoint-security)
   1. [SentinelOne Installation - Germany, the Netherlands, Italy, and Austria Only](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/#sentinelone-installation---germany-the-netherlands-italy-and-austria-only)
1. [Additional Resources](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/#additional-resources)

### GitLab Linux Onboarding 101: Before You Begin

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

To get set up on your new Linux laptop, you will need to have the following:

1. Your GitLab-provided Dell laptop
1. A boot-capable USB drive (At least 8GB)
1. An up-to-date iOS or Android device with a camera OR a YubiKey
1. The Okta activation email sent to your personal email on your first day

### GitLab Linux Onboarding 101: Security Requirements

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

>**Note**: Ubuntu LTS (latest version) is the only approved Linux distribution. This ensures GitLab meets all regulatory and compliance standards, and Ubuntu has proven highly reliable for running the required security tools.

Before being able to log into Okta, the following security requirements must be met:

1. **Full-Disk Encryption:** LUKS encryption must be enabled
1. **Hostname:** The laptop's hostname must match our standard naming convention. See the [Linux Hostname Rename Script](https://gitlab.com/gitlab-com/gl-security/corp/engineering/corpsecdevices.gitlab.io/-/blob/main/docs/Tech_Stack/Fleet/Linux_Rename_Script.md) for instructions
1. **Fleet:** Device management must be installed
1. **EDR:** CrowdStrike Falcon or SentinelOne (Germany, the Netherlands, Italy, and Austria only) must be installed

### GitLab Linux Onboarding 101: Initial Installation and Disk Encryption

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

The default version of Ubuntu that ships on Dell laptops does not have disk encryption enabled. Encrypting a disk after OS installation is not recommended and may cause issues. You will need to reinstall the OS with encryption enabled.

1. Download the latest Ubuntu LTS release [here](https://ubuntu.com/download/desktop)
1. Create a bootable USB drive using [balenaEtcher](https://etcher.balena.io/) or similar
1. Follow [this guide](https://ubuntu.com/tutorials/install-ubuntu-desktop#1-overview) to erase the disk and install a fresh copy of Ubuntu.
   1. Install third-party for graphics and Wi-Fi
   1. **Make sure to select `Use LVM and encryption` when prompted**
   1. Complete the installation and boot into your desktop
1. Enable the firewall:
   1. Open the terminal and run `sudo ufw status`
   1. If the response is `Status: inactive` run `sudo ufw enable`
   1. If ufw is not installed, run `sudo apt install ufw` first.
1. Update your system:
   1. Open the terminal and run `sudo apt update && sudo apt upgrade`
1. Enable fingerprint verification for fast logins - [Log in with a fingerprint](https://help.ubuntu.com/stable/ubuntu-help/session-fingerprint.html.en)
   1. Additional resources: [fprint](https://fprint.freedesktop.org/)

### GitLab Linux Onboarding 101: Initial Okta Login

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

>**IMPORTANT**: As a new-hire, you will be able to perform your initial Okta login without all security requirements being met. However, all required steps must be completed on your first day or you will no longer be able log in.

Complete all required steps in [Onboarding 101](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/) before continuing.

### GitLab Linux Onboarding 101: Device Management and Endpoint Security

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

We utilize Fleet to manage all of our Linux devices. Fleet will enable you to access Okta, provides a central repository for some of our most commonly used applications (e.g. Zoom), and will let you know about any  potential security issues on your laptop.

Please use [this page](https://internal.gitlab.com/handbook/security/corporate/tooling/fleet/#enrolling-in-fleet) for the installation files and guide.

Enrolling your laptop in Fleet will also automatically install CrowdStrike Falcon on your machine unless you are based in Germany, the Netherlands, Italy, or Austria.

#### GitLab Linux Onboarding 101: SentinelOne Installation - Germany, the Netherlands, Italy, and Austria Only

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

As CrowdStrike has not yet been approved for the above regions, users there will need to manually install SentinelOne Endpoint security in addition to Fleet.

Please click [here](https://handbook.gitlab.com/handbook/security/corporate/systems/sentinelone/setup/) for the necessary files and set-up instructions.

### GitLab Linux Onboarding 101: Additional Resources

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

- [Linux tools and tips](https://handbook.gitlab.com/handbook/tools-and-tips/linux/)
- [CrowdStrike - Endpoint Detection and Response](https://internal.gitlab.com/handbook/security/corporate/tooling/crowdstrike/)
- [YubiKey Self-Service Purchasing Guide](https://handbook.gitlab.com/handbook/security/corporate/systems/yubikey/purchasing/)
- [1Password for Linux](https://1password.com/downloads/linux)
- #linux in Slack for questions and discussions

### GitLab Linux Onboarding 101: Need Help?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/linux-onboarding101/

If you need further assistance with setting up your laptop please join our weekly onboarding call scheduled every Tuesday (Check your Calendar!) or please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

## GitLab IT - Mobile Device Onboarding

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/

To be able to access applications behind Okta (e.g. Slack, GMail, Calendar, etc) on a mobile device; the device needs to be enrolled in Okta Verify, and a passkey needs to be saved on the device.

### GitLab IT - Mobile Device Onboarding: Table of Contents

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/

1. [Mobile Passkey and YubiKey Setup](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/#mobile-passkey-and-yubikey-setup)
1. [Okta Verify](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/#okta-verify)

#### GitLab IT - Mobile Device Onboarding: Mobile Passkey and Yubikey Setup

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/

> Adding a passkey to your mobile device will not give GitLab any access to any data on your phone. For more information, please see https://support.okta.com/help/s/article/Passkey-Management
> The steps below apply to both iOS and Android devices

<ol>
  <li>On your laptop, open Chrome and go to  Okta Settings</li>
  <li>Next to <b>Security Key or Biometric Authenticator</b>, click <b>Set up another</b></li>
  <li>Verify your identity via your preferred method (e.g. Touch ID, 1Password, etc)</li>
  <li>Click <b>Set up</b> followed by <b>set up</b>
    <ol type="a">
      <li>If the 1Password <b>Save Passkey</b> pop-up appears, click <b>x</b></li>
      <li>If <b>Use Touch ID to sign in?</b> pop-up appears, click <b>Cancel</b></li>
    </ol>
  </li>
  <li>When asked to <b>choose where to save your passkey for gitlab.okta.com</b>, select <b>Use a phone, tablet or security key</b> - A QR code should now appear on screen
    <ol type="a">
      <li><b>YubiKey</b>: Insert your YubiKey and press the button</li>
      <li><b>iOS</b>:
        <ol type="i">
          <li>Ensure that iOS is up-to-date</li>
          <li>Ensure that you have the <b>Password</b> app installed and activated in your system settings</li>
            <li>Go to <b>Settings</b> > <b>General</b> > <b>AutoFill & Passwords</b> > ensure that <b>Set Up Codes In</b> should be using the <b>Passwords</b> app.</li>
          <li>Open the camera app and scan the QR code</li>
          <li>Select to save a passkey and follow the steps on your phone to save the passkey</li>
        </ol>
      </li>
      <li><b>Android</b>:
        <ol type="i">
          <li>Ensure that Android is up-to-date</li>
          <li>Open the <b>Camera</b> app OR <b>Google Lens</b>, depending on your device</li>
          <li>Scan the QR code and select the option to save a passkey to your Google account</li>
          <li>On Samsung devices, when prompted to <b>Skip the QR code next time<b>, select <b>not now</b> and proceed to save the passkey to your Google account. Please make sure that you save the passkey to Google’s passkey manager and not Samsung Passkey.
        </ol>
     </li>
   </ol>
  </li>
</ol>

#### GitLab IT - Mobile Device Onboarding: Okta Verify

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/

> These steps apply to Apple and Android devices

<ol>
  <li>Download the Okta Verify app from the App Store (Apple) / Play Store (Android)</li>
  <li>On your laptop, click on the Okta Verify</b> icon at the top of your screen, near the battery indicator and select <b>Open Okta Verify</b></li>
  <li>Click on your account, indicated by your name and email address</li>
  <li>Click <b>Export account</b></li>
  <li>Verify your identity via Touch ID, and enable bluetooth if prompted
    <ol type="a">
      <li>You should now see a QR code on screen</li>
    </ol>
  </li>
  <li>Ensure that bluetooth is enabled on your mobile device and that the device is on the same Wi-Fi network as the laptop</li>
  <li>Open the Okta Verify app on your mobile device
    <ol type="a">
      <li>If this is your first time using the app, select <b>Add account from another device</b></li>
      <li>If you have used the app before, press the <b>+</b> button near the top of the screen</li>
    </ol>
  </li>
  <li>On the <b>Choose account type</b> screen, select <b>Organization</b></li>
  <li>Select <b>Import Account</b> followed by <b>Scan QR code</b></li>
  <li>Scan the QR code on your laptop screen</li>
  <li>On your laptop, enter the 6-digit pin shown on the phone screen</li>
  <li>On your mobile device, enable biometric verification when prompted</li>
  <li>You can verify that your phone is successfully enrolled by going to Okta Settings and verifying that your phone is listed under <b>Okta Verify</b></li>
</ol>

#### GitLab IT - Mobile Device Onboarding: Okta Verify - Manual Setup

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/

> Use these steps in case the mobile app fails to connect to the laptop app or the laptop app is unavailable

<ol>
 <li>Ensure that you have an Okta passkey saved on your phone</li>
  <li>Download the Okta Verify app from the App Store (Apple) / Play Store (Android)</li>
  <li>Open the Okta Verify app on your mobile device
    <ol type="a">
      <li>If this is your first time using the app, select <b>Get started</b>, and continue until you get to the <b>Choose account type</b> screen</li>
      <li>If you have used the app before, press the <b>+</b> button near the top of the screen</li>
    </ol>
  </li>
  <li>On the <b>Choose account type</b> screen, select <b>Organization</b> and then <b>Skip</b></li>
  <li>Select <b>No, Sign in Instead</b></li>
  <li>For <b>Organization's sign-in URL</b>, enter <b>gitlab.okta.com</b></li>
  <li>Enter your <b>Okta Username</b> and <b>Password</b> and sign in</li>
  <li>Agree to the terms on screen and enable Touch ID</li>
</ol>

### GitLab IT - Mobile Device Onboarding: Need Help?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/

If you need further assistance with setting up your laptop please join our weekly onboarding call scheduled every Tuesday (Check your Calendar!) or please contact us via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

## GitLab Laptop Management

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

### GitLab Laptop Management: Introduction

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

The EUS team oversees all laptop procurement and management. While certain aspects, such as endpoint management configurations, are supported by the CorpSec team, we generally act as the point of contact for all related issues.

At GitLab, we use centralized laptop management for company issued devices. If you are in possession of a company issued device, the details below apply to you. However, not all endpoint management technologies GitLab deploys will be required for all devices. Some technologies may be specific to the hardware platform or operating system.

We order laptops in bulk through our global vendors to ensure on time and consistent delivery experiences for all team members.

**We work through existing inventory before ordering new releases** This means the newest model will not be immediately available when announced. There is no set timeline for when new models will be in stock - it will vary by region depending on the pace of new hires and device refreshes in each area.

**Laptop configurations vary by regional inventory availability.** For example, some regions may have 2024 models in Space Gray while others have 2025 models in Silver.

> **Note**: In most cases, we will prioritize new hire laptop orders over refreshes. Refreshes may be delayed, depending on stock availability.

### GitLab Laptop Management: Laptop Specs

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

GitLab approves and supports the use of macOS and Linux for team member laptops. To keep GitLab IT Support efficient, Windows is not supported as a laptop OS.

Further information on GitLab authorized operating systems, versions, and exception process is available on the internal [Approved Operating Systems for GitLab Team Member Endpoint Systems](https://internal.gitlab.com/handbook/security/corporate/operating-systems/) page.

Apple hardware is the standard choice for GitLab team members. Linux is available as an alternative for team members who prefer it, but is not encouraged due to limited support. Team members choosing Linux must be fully self-sufficient.

#### GitLab Laptop Management: Apple Hardware

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

Our standard laptop offerings include:

* MacBook Pro 14-inch - 24GB Unified memory / 1TB storage **Standard model**
* MacBook Pro 16-inch - 64GB Unified memory / 1TB storage **Performance model**
* MacBook Pro 14-inch - 64GB Unified memory / 1TB storage **Performance model**

Most roles that require higher performance machines are approved for a 14" or 16" MacBook Pro performance model. Please see this [spreadsheet](https://docs.google.com/spreadsheets/d/1409j22VpvOwF7DrVGhvJ4PJmwboG0NjoMu6UKx8YXfE/edit?usp=sharing) (public) to determine which machine you are eligible for.

#### GitLab Laptop Management: Linux Hardware

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

Linux is available as an alternative to macOS, but is not encouraged due to limited support. By choosing Linux, you accept full responsibility for maintaining your environment and understand that IT does not provide support. There is a #linux channel in Slack for exchanging tips and tricks, but it is not an official helpdesk resource.

**Dell is the only approved Linux laptop vendor.** These laptops generally come pre-loaded with Ubuntu Linux. Dell does not sell laptops pre-installed with Linux in some countries; team members will need to install Linux themselves in those cases.

> The maximum price of Linux laptops is not to exceed **the price of the equivalent [16" MacBook Pro laptop](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/#apple-hardware)**.

**Ubuntu LTS (latest version) is the only approved Linux distribution.**

##### GitLab Laptop Management: Requirements

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

* **Fleet Enrollment:** All Linux endpoints must have [Fleet](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/#fleet) installed.
* **EDR Agent:** CrowdStrike or SentinelOne is required (installed automatically via Fleet).
  * **SentinelOne:** Netherlands, Germany, Italy, Austria, France.
  * **CrowdStrike:** All other regions.
* **Full-Disk Encryption:** LUKS encryption is required.
* **Self-Managed:** You are responsible for maintaining your Linux environment, including security patching and version upgrades.

EDR deployment is required on all team member endpoint systems, including [virtual machines](https://handbook.gitlab.com/handbook/security/corporate/systems/sentinelone/#virtual-machines). Docker containers are excluded from MDM/EDR enrollment requirements.

#### GitLab Laptop Management: Windows for Customer Support and Product Development

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

Windows cannot be used to access GitLab Corporate services (e.g. Slack, G-Suite, GitLab.com); Windows OS can only be used in addition to a GitLab managed device. We understand specific roles will need to use Windows to ensure platform and ecosystem support for GitLab customers and partners who develop for the Microsoft Ecosystem.

The usage of virtualized Windows is highly preferred and should satisfy most support and development need. Complete details about Windows usage is available on the internal [Approved Operating Systems for GitLab Team Member Endpoint Systems](https://internal.gitlab.com/handbook/security/corporate/operating-systems/#windows-for-customer-support-and-product-development) page.

### GitLab Laptop Management: Laptop Management Policies

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

In addition to specific hardware requirements, we also employ various policies and software solutions to ensure that all GitLab devices remain secure.

#### GitLab Laptop Management: Endpoint Management

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

##### GitLab Laptop Management: Fleet

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

[Fleet](https://fleetdm.com/) is an Open-Source remote management system that is required on all Macs and Dell devices in order to be able to access GitLab Corporate services. It allows us to remotely manage enrolled laptops to ensure security compliance, and perform tasks such as pushing updates, encrypting devices, and remotely locking and wiping machines.

All new Macs purchased and shipped by GitLab vendors are automatically enrolled in Fleet. It may be necessary to [manually enroll](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/#manual-mac-setup) a Mac if it was self-procured. GitLab Corporate services should not be accessed from a Mac that is not enrolled in Fleet.

#### GitLab Laptop Management: Backblaze

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/

[Backblaze](https://www.backblaze.com/) is a tool that might be deployed to backup data on your company owned device in the event of a security or legal hold/investigation and only following a request of the Legal and People Ops teams, subject to local data, privacy and employment laws.

Defense in depth, in part, means you make a best effort to be secure at each layer. To read through more instructions, please refer to [security best practices](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/) when configuring your new laptop.

## Laptop Offboarding and Returns

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/

In cases where a team member does not qualify to keep the GitLab issued laptop, we may request the device to be returned to GitLab stock, or offer the option to buy it at a reduced cost. We also offer options in cases where a member is eligible to keep their old laptop but may choose not to.

#### Laptop Offboarding and Returns: Laptop Offboarding

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/

At GitLab’s discretion, company issued devices may be retained at no cost under the following conditions:

* The laptop has been in use at least three years and a refresh is approved
* A team member has received permission from EUS to keep their old laptop in the case of an early replacement
* A former team member has had the laptop in active use for at least one year at the time of their offboarding
* A former team member has received approval from PeopleOps and EUS to keep their old laptop in cases where the device has been in use for less than one year at the time of offboarding

All retained laptops must be wiped by EUS before we can transfer ownership of the device. Please see the [Laptop Wipe](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/) page for more details

#### Laptop Offboarding and Returns: Laptop Returns

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/

At GitLab’s discretion, we may request company issued devices be returned under the following conditions:

* A member has had the laptop for less than one year at the time of their offboarding
* A member was found to be in violation of their employment terms at the time of their offboarding
* A member is involved in cases of investigation, misconduct, termination for cause, any violation of GitLab’s Code of Business Conduct & Ethics, or other legal or security related inquiries.
* If the EUS team has been notified of a current hold for the offboarded team member, we will need to consult internally before proceeding.
* Approved laptop replacements where the old laptop is less than three years old

EUS will need to confirm current shipping address, phone number and user's availability to facilitate the return. GitLab will cover all costs associated with a return and can provide a return kit unless requested otherwise. You may also purchase a cardboard box with packing foam before your last day and expense it in Navan under Office supplies & consumables. IT will provide a prepaid shipping label to return the laptop.

> In the case of hardware returns, our vendors may reach out directly for additional information or requests.

#### Laptop Offboarding and Returns: Laptop Buybacks

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/

>The option to purchase or to keep a laptop at no cost may be voided where the team member is involved in cases of investigation, misconduct, termination for cause, any violation of [GitLab’s Code of Business Conduct & Ethics](https://ir.gitlab.com/governance/governance-documents/default.aspx), or other legal or security related inquiries.

If the team member has not completed 1 calendar year at the time of offboarding or has received a laptop refresh within the past year, they have the option, at GitLab’s discretion, to purchase their laptop for current net value from GitLab. If the laptop has been used by the team member for more than one year at the time of offboarding, they can, at GitLab’s discretion, opt to keep their laptop at no cost. Subject to promptly working with the company during the offboarding process to enable the laptop to be wiped and, when required by applicable legal obligations, imaged for preservation purposes. If GitLab needs to create an image of the team member's computer for preservation purposes, that may be accomplished via sending the computer to GitLab Corporate Security via prepaid package or remotely via [Backblaze](https://handbook.gitlab.com/handbook/security/corporate/systems/backblaze/).

If the team member would like to purchase the laptop, and the company has agreed, they will need to send an email to laptops@gitlab.com to start the process. If purchasing, our Manager of IT, or Lead IT Analyst can approve, and send the team member an email with the determined value. If the team member decides to move forward with purchasing, our accounting department will reach out with payment information.

If the departing team member opts not to keep or [donate](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-donations) their laptop, they can [return](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-returns) it to GitLab.

**If the team member is under an active Legal Hold or possesses material related to an active Company investigation, they must comply with the notice requirements. Failure to comply with an active Legal Hold may expose the team member or the Company to adverse consequences, including civil or criminal penalties and sanctions. Their obligation to follow the procedures outlined in the notice continues until the hold is lifted, even if they depart the Company. If the team member departs the Company, all Company devices and any material they're holding in accordance with any active Legal Hold Notice or active Company investigation should be turned over upon their departure.**

#### Laptop Offboarding and Returns: Laptop Donations

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/

Hardware donations help bridge the digital divide by providing technology learning access to people in disadvantaged areas and underrepresented groups. GitLab offers the option to donate used devices to [vendors on a curated list](https://docs.google.com/spreadsheets/d/15g4v5coC_yLlVNTKUZMwATllZhxzqbxrtvwJsi8bjXE/edit#gid=0) after 3 years of use. This curated list has been a result of the [Upstream Diversity Working Group](https://handbook.gitlab.com/handbook/company/working-groups/upstream-diversity/).

The vendors on the list have been meeting the following criteria:

* Their focus group should be people in disadvantaged areas and/or underrepresented groups
* They should be non-profit
* Their values have to align with GitLab's CREDIT values
* They should pass a "negative-press" check (first 2 pages of Google)

If you, as a GitLab team member, would like to add a vendor aligned with the criteria, please comment in the [Vendor sheet](https://docs.google.com/spreadsheets/d/15g4v5coC_yLlVNTKUZMwATllZhxzqbxrtvwJsi8bjXE/edit#gid=0).

##### Laptop Offboarding and Returns: Process

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/

1. When creating a [laptop refresh](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/#laptop-refreshes) issue you may indicate that you would like to donate the laptop and to which [approved vendor](https://docs.google.com/spreadsheets/d/15g4v5coC_yLlVNTKUZMwATllZhxzqbxrtvwJsi8bjXE/edit#gid=0)
    1. In case of offboardings, please reach out to us via [email](mailto:laptops@gitlab.com) and let us know if we can help.
1. Indicate in the issue which option of logistics will be used: Local Drop off or Sending via courier.
1. For security reasons, ensure that you have completed the [laptop wipe](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/) process before drop off or sending.

Please reach out through Compass app (type "Compass" in the top search bar to find it) in Slack or email laptops@gitlab.com if you have any questions or concerns.

## Laptop Ordering

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

### Laptop Ordering: Shipping Locations

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

Team members that live in these countries can be serviced via the IT Laptop Ordering Process: North America (US, Canada, Mexico), most of the EU, the UK, Japan, Philippines, Singapore, Australia, New Zealand, India, Israel, South Korea.

We are adding supported countries as we expand our vendor relationships globally.
Standard vendor procurement is not yet available in Brazil, Armenia, Ukraine, Slovenia, Vietnam, Indonesia, Pakistan, Moldova, or Ecuador. Team members in these countries are supported through a self procurement and reimbursement process instead.

If a team member's country is not listed above or for any general laptop procurement questions please contact it-help@gitlab.com or your Candidate Experience Specialist to discuss alternate options.
If the team member requires financial assistance to purchase the hardware, the Company can advance the funds to help facilitate the purchase (see Exception Processes below).

### Laptop Ordering: Laptop Purchasing and Shipping Process

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

After Corp IT receives your laptop order, we will start working on the request. New hires can expect their GitLab laptop to arrive no later than 2-3 business days before their start date. We leverage business relationships with different vendors across the globe to accomplish this remotely. Please note delivery times will vary depending on location, hardware supply, vendor selection, and shipping method.

>Our performance KPI targets over 90% of new hire laptops delivered before their start date. Metrics are tracked internally on this [handbook page](https://internal.gitlab.com/handbook/it/end-user-services/gitlab-laptop-metrics/)

### Laptop Ordering: New Hire Laptop Ordering Process

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

New hires need to fill out the laptop request form as soon as possible to avoid delays. The Candidate Experience Specialist sends the welcome email, which includes the form link and starts the laptop ordering process.

Once the new hire submits the form, their laptop should arrive no later than 2-3 business days before their start date. We work with vendors around the world to ship laptops directly to new hires.

**Please note:** Delivery times vary depending on location, hardware supply, vendor selection, and shipping method.

In some instances, we may be able to work out priority or overnight delivery. We will not be able to service this for all cases and regions. If this is needed please reach out to `it-help@gitlab.com` or talk with your Candidate Experience Specialist to review all options available.

If you are a hiring manager or member of the hiring/recruiting team, you may check the status and content of a new hire's order by asking [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/) for an update.

Minimum processing time for laptop requests before shipping. Some countries may take longer due to required documentation for delivery.

* North America New Hires - 3 weeks (Apple) and 5 weeks (Linux)
* EMEA/APAC New Hires - 3 weeks (Apple) and 5 weeks (Linux)
* Other Regions - 4 weeks (Apple) and 9 weeks (Linux)

Should a laptop not be available to a new GitLab team member upon their start date, the hiring manager or a member of the hiring/recruiting team must request a [security exception](https://gitlab.com/gitlab-com/gl-security/security-assurance/security-compliance-commercial-and-dedicated/exceptions/-/issues/new?description_template=exception_request) for the new hire to temporarily use a personal macOS or Linux laptop.

If, in the rare case, your laptop arrives damaged or unusable prior to your start date, please reach out to your Candidate Experience Specialist and CC [it-help@gitlab.com](mailto:it-help@gitlab.com) for next steps on an immediate replacement or repair.

Scammers may impersonate GitLab and target job seekers. GitLab will never ask new hires to send us funds for equipment purchases.

Read the ["What to know about a fake job scam impersonating GitLab"](https://about.gitlab.com/blog/2023/06/29/fake-gitlab-job-scam/) blog post to learn the warning signs and how to protect yourself.

### Laptop Ordering: Laptop Refreshes

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

> **Note**: Corp IT will prioritize new hire laptop orders over refreshes. Refreshes may be delayed, depending on stock availability.

Team members are eligible for a refreshed laptop after 3 years of active use. The 3 year period:

* Begins when a team member starts actively using their assigned laptop, not necessarily when it was first received
* Resets when a replacement laptop is issued due to damage, malfunction, or other circumstances
* Is based on the device's usage period, not the team member's employment duration

If the laptop is sufficient for your needs, you may opt to continue using the laptop until it no longer receives the latest macOS version from Apple (approximately 5 years).

Please use [this template](https://gitlab.com/gitlab-com/it/end-user-services/issues/laptop-issue-tracker/-/work_items/new?description_template=Laptop_Refresh_Upgrade) to request a laptop refresh.

The old laptop must be [wiped](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/) or [returned](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-returns) **within 2 weeks of receiving the replacement laptop**. We recommend using [AirDrop](https://support.apple.com/guide/mac-help/use-airdrop-to-send-items-to-nearby-devices) or [Google Drive](https://handbook.gitlab.com/handbook/tools-and-tips/#adding-google-drive-to-your-mac) to transfer files directly from the old to the new MacBook.

> **If GitLab discovers that a device has not been wiped according to policy, GitLab may act to enforce a remote lock/wipe without notice.**

After 3 years of use, the team member may retain the laptop at no cost after a wipe has been completed by IT. The option to keep a laptop at no cost may be voided where the team member is involved in cases of investigation, misconduct, termination for cause, any violation of [GitLab’s Code of Business Conduct & Ethics](https://ir.gitlab.com/governance/governance-documents/default.aspx), as well as other legal or security related inquiries. Please also refer to our [Laptop Buyback Policy](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-buybacks).

### Laptop Ordering: Laptop Replacements

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

We get it, sometimes things change! If your laptop is not sufficient for your role, you can request a replacement laptop if you are not yet eligible for a 3 year refresh. Replaced laptops will need to be returned to be repurposed at GitLab IT's discretion.

Replacement laptops can be requested by [creating an issue](https://gitlab.com/gitlab-com/it/end-user-services/issues/laptop-issue-tracker/-/issues/new?issuable_template=Laptop_Replacement) in the End User Services issue tracker project. Please describe the reason for your replacement request in the issue. (laptop is not sufficient for job duties, internal transfer to a new role, etc)

**Replacements will require approval from IT as well as your manager within the issue.**

### Laptop Ordering: Exception Processes

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

Most laptop orders will fall under the standard ordering processes. However, we do account for non-standard requests that may pop-up occasionally and require additional steps and approvals.

#### Laptop Ordering: Laptops Out of Spec

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

If a requested laptop is outside the standard specifications listed [here](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/#laptop-specs), approval will be required from the team member's manager as well as the Device Logistics Team before purchasing the laptop. Once your manager has approved, please tag `@gitlab-com/gl-security/corp/logistics` for logistics approval.

#### Laptop Ordering: Self procurement

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

**Cost will not be covered by GitLab without proper approval**

IT approval is required for self procurement of laptops. Self procurement is only available if you are in a region where we are not able to have a laptop delivered. If the team member desires financial assistance to purchase the hardware, GitLab can advance the funds to help facilitate the purchase. See the handbook page for [Temporary Advances](https://internal.gitlab.com/handbook/finance/expenses/#team-member-expense-temporary-advances). For current team members, please obtain two quotes from local retailers (online or physical) and include them in the refresh/replacement issue.

IT must verify the laptop specs and cost before approval is given. The created issue will be verified by the AP team to release funds.

>Laptops paid for or reimbursed by the company are property of GitLab. They must be enrolled using the proper Endpoint Management System for accurate [asset tracking](https://handbook.gitlab.com/handbook/finance/accounting/#fixed-asset-register-and-asset-tracking).

#### Laptop Ordering: Additional Laptop Request

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

If you are in need of an additional device, have business justification, manager approval and IT approval, you can request an additional laptop through the [Laptop Refresh/Upgrade template](https://gitlab.com/gitlab-com/it/end-user-services/issues/laptop-issue-tracker/-/issues/new#). Please note that if the secondary device is approved it will be a refurbished device, not a new device.

#### Laptop Ordering: Use of Personal Laptop

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

We do not allow personal laptops to be used for GitLab work. If a laptop is not available to a new GitLab team member upon their start date, it is permissable for them to temporarily use a personal macOS or Linux laptop.

#### Laptop Ordering: Laptop exceptions not listed

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/

Any circumstance that falls outside of the listed exceptions or if GitLab IT deems it necessary, a Laptop Exception can be created using this [template](https://gitlab.com/gitlab-com/gl-security/security-assurance/security-compliance-commercial-and-dedicated/exceptions/-/issues/new?issuable_template=exception_request). These requests require approval from leadership across multiple departments and are discouraged due to the possibility of data leakage.

## Laptop Repairs

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-repairs/

**Any loss or damage must be reported to IT as soon as it occurs.**

If your laptop has been damaged, you must open an issue in the [End User Services Issue Tracker](https://gitlab.com/gitlab-com/it/end-user-services/issues/laptop-issue-tracker/-/issues/new?issuable_template=Laptop_Repair) to document what is broken. GitLab IT will be able to help assess the damage and provide guidance on the most beneficial repair option.

### Laptop Repairs: Repair options

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-repairs/

In some regions, GitLab IT has an Apple certified vendor to perform repairs. At GitLab IT's discretion and vendor availability, the broken laptop may be sent to the vendor for repair. Our GitLab IT team can check if vendor support is available in your region. For minor repairs or when vendor support isn't an option, they may suggest visiting an Apple authorized service center in your area.

Estimates or quotes from an Apple authorized service center must be included in the issue before approval. Approval must be given by IT and your manager **prior** to any repair work being done. Either a picture or PDF are acceptable and should include some identifying information about the laptop (serial number, year, make, model). If the quote for the repair is less than $1,000 USD, and can be completed within a short time frame, GitLab IT may recommend/approve the Apple authorized service center to complete the work. If the repair is going to take longer than a day, make sure you have a back up laptop that uses an approved OS.

If the repair is going to be more than $1,000 USD and/or take too long to fix, GitLab IT may decide to replace the laptop. In those cases, a replacement laptop will be shipped out and the broken laptop collected to be repaired or recycled. If IT confirms the laptop needs to be replaced, please create [an issue for the replacement](https://gitlab.com/gitlab-com/it/end-user-services/issues/laptop-issue-tracker/-/issues/new?issuable_template=Laptop_Replacement) and link it to the laptop repair issue. When you receive the new laptop, please follow the guidelines in the replacement template.

Broken laptops do not qualify for the [Laptop Buyback Policy](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-buybacks) and will need to be returned to GitLab IT. Replacements for broken laptops may be lightly used, but will be the same model of laptop (a performance model wouldn't be replaced by a standard model).

## Laptop Security Configuration Standards

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/

All laptops should be configured with security in mind. See the linked configuration guides and policies below.

Do not install software with many known security vulnerabilities.

Follow the [Third Party Risk Management Procedure](https://handbook.gitlab.com/handbook/security/security-assurance/security-risk/third-party-risk-management/) for review of services individually deployed on endpoint devices. After a decision regarding deployment of an endpoint management solution is made the process will be redesigned accordingly and services, where applicable, will be retroactively reviewed. Please ensure you continue to follow the requirements defined in the [acceptable use policy](https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/).

> **Using iOS or Android?** See the [Mobile Devices (Phones and Tablets)](https://handbook.gitlab.com/handbook/security/corporate/services/phones) page.
>
> **Using Linux?** See the [Linux Desktop Security Standards](https://handbook.gitlab.com/handbook/security/corporate/systems/linux/security) page.

## Laptop Backups

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/backups/

### Laptop Backups: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/backups/

When backing up data team members' laptops should use GitLab’s Google Drive.

Our deployment is regularly tested and data at rest is encrypted by default.

## Laptop Web Browsers

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/browsers/

### Laptop Web Browsers: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/browsers/

We use Google Chrome as our primary web browser since many of our collaboration and security tools are natively integrated with Google.

We do not recommend or support using other browsers such as Firefox, Safari, etc. While we recognize that there are scenarios where alternate browsers are needed eventually all access to GitLab resources will require Google Chrome.

### Laptop Web Browsers: Configuration Steps

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/browsers/

- [Vendor Docs - Install Chrome](https://support.google.com/chrome/answer/95346?hl=en&co=GENIE.Platform%3DDesktop&oco=0#zippy=%2Cmac)
- [Vendor Docs - Chrome Profiles](https://support.google.com/chrome/answer/185277?hl=en&ref_topic=7439538&sjid=3263200837792153330-NC)

### Laptop Web Browsers: Enterprise Browser Management

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/browsers/

[Chrome Enterprise Browser Management](https://chromeenterprise.google/browser/management/) is a service that allows Corporate Security system administrators to achieve the following benefits:

- Effective management and security reports
- Improve the user experience and implement standardized configurations
- Implement quick and effective patching for outdated or vulnerable Chrome versions
- Management of Chrome extensions and versions, including allowlist and blocklist
- Implementation of [Chrome policies](https://chromeenterprise.google/policies/)

Changes are managed using standard [Change Management](https://gitlab.com/gitlab-com/business-technology/change-management) processes, including testing with designated alpha and beta testing users for feedback prior to organization rollouts. All significant changes are announced in company-wide channels.

### Laptop Web Browsers: Password Management

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/browsers/

Do not allow the Chrome, Safari, or Firefox web browser to save your passwords. Do not use a personal password manager (Bitwarden, LastPass, etc.) or personal 1Password account to store your work credentials. This presents an unnecessary risk.

We use [1Password Business](https://1password.com/business-security) and the [1Password Chrome Extension](https://chromewebstore.google.com/detail/1password-%E2%80%93-password-mana/aeblfdkhhhdcdjpifhhbdiojplfjncoa?hl=en&pli=1) for storing and autofilling all passwords, passkeys, and 2FA One Time Password (OTP) codes.

- [1Password Setup Guide](https://handbook.gitlab.com/handbook/security/corporate/systems/1password/setup)

### Laptop Web Browsers: Personal Use

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/browsers/

- [Personal Use Policy](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/personal)

- Configurations are in place to prevent using personal Google Chrome profiles to login to GitLab.com Google resources. These controls only impact GitLab-issued laptops.

## Laptop Disk Encryption

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/encryption/

### Laptop Disk Encryption: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/encryption/

All laptops are required to have full disk encryption enabled.

All team members needed to provide proof of disk encryption in the new laptop order or onboarding issue.

### Laptop Disk Encryption: Apple macOS

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/encryption/

> **No Action Required:** We use [Fleet](https://handbook.gitlab.com/handbook/security/corporate/systems/macos/) to enable FileVault for you automatically and monitor for any laptops that are misconfigured. New Macs turn on FileVault during setup. Manually enrolled Macs prompt you to log out and back in to turn it on.

#### Laptop Disk Encryption: Verify and provide proof of encryption

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/encryption/

1. Choose **Apple menu** > **System Settings**.
2. Click **Privacy & Security**.
3. Scroll down to **FileVault** and verify that it is turned on.
4. Choose **Apple menu** > **About This Mac** to show your serial number.
5. If you need to provide proof of encryption, take a single screenshot with both windows side by side.

[Vendor Docs - Protect data on your Mac with FileVault](https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac)

### Laptop Disk Encryption: Linux

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/encryption/

You need to enable Disk Encryption when you first set up the OS. Enabling the feature later is not recommended as it can lead to instability.

To provide proof of encryption, take a screenshot showing the output of `sudo dmsetup ls && sudo dmidecode -s system-serial-number && cat /etc/fstab`.

## Laptop Firewalls

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/firewall/

### Laptop Firewalls: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/firewall/

All laptops need to have the operating system firewall enabled.

GitLab uses SaaS web applications and does not use a VPN to access most services (unless you are a Infrastructure or Security system administrator).

See the [wireless networks](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/networks) handbook page to learn more about best practices when traveling and using public networks.

### Laptop Firewalls: Configuration Steps

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/firewall/

#### Laptop Firewalls: Apple macOS

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/firewall/

- [Vendor Docs - Enable the Firewall](https://support.apple.com/guide/mac-help/block-connections-to-your-mac-with-a-firewall-mh34041/mac)
- [Vendor Docs - Firewall Settings](https://support.apple.com/guide/mac-help/change-firewall-settings-on-mac-mh11783/mac)

#### Laptop Firewalls: Ubuntu Linux

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/firewall/

- [Vendor Docs](https://ubuntu.com/server/docs/firewalls)

### Laptop Firewalls: Advanced Firewalls

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/firewall/

For team members that are security conscious, you can purchase and expense 3rd party firewall software like [Little Snitch](https://www.obdev.at/products/littlesnitch/index.html) or [LuLu](https://objective-see.org/products/lulu.html). These allow you to monitor and control outbound traffic on a per-application basis.

Be sure to allow Fleet, Munki, and your EDR agent (CrowdStrike or SentinelOne) to communicate with their management servers.

### Laptop Firewalls: Network Exceptions

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/firewall/

Sometimes a team member needs to test a particular scenario that requires bypassing of the firewall.

It is important to not use tools designed to circumvent network firewalls for the purpose of exposing your laptop to the public Internet. An example of this would be using [ngrok](https://ngrok.com/) to generate a public URL for accessing a local development environment.

Our core product offers remote code execution as a feature. Other applications we test often expose similar functionality via the relaxed nature of development environments. Running these on a laptop exposed to the Internet would essentially provide a back-door for remote attackers to abuse. This could result in the complete compromise of your home network and all business and personal accounts that have been accessed from your machine.

Our [Acceptable Use Policy](https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/) prohibits circumventing the security of any computer owned by GitLab, and using ngrok in this manner is an example of circumventing our firewall requirements.

An alternative to ngrok is to use [GitLab Sandbox Cloud](https://handbook.gitlab.com/handbook/company/infrastructure-standards/realms/sandbox/#how-to-get-started) to create temporary infrastructure.

If you do need to circumvent the firewall, please ensure that you do it as safely as possible by ensuring one of the following network scenarios/configurations is used for your laptop:

- If you do not need Internet access during your test scenario, disconnect from the Internet before disabling the firewall for your tests and re-enable it before re-connecting to the Internet.

- Make sure the connected network is not a public network, or a network with a publicly-known WiFi password (e.g. a coffee shop WiFi network with the password written on a chalkboard). Your home network with your laptop behind the built-in firewall in your Internet router that protects your network is considered a non-public network. Refer to [wireless networks](https://handbook.gitlab.com/handbook/security/network-isolation/) for more information.

- Keep the firewall active and make use of virtual machines and containers to create a self-contained network configuration.

- If your testing is frequent, configure the firewall to only allow the ports needed for your testing, and stay on an [isolated network](https://handbook.gitlab.com/handbook/security/network-isolation/) or use a [personal VPN](https://handbook.gitlab.com/handbook/tools-and-tips/personal-vpn/).

- Contact the Security department in the `#security` Slack channel if you have questions about this.

## Laptop iCloud Drive

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/icloud/

### Laptop iCloud Drive: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/icloud/

To help protect company data and improve collaboration, any yellow, orange, or red data should be stored in Google Drive, GitLab issue or repository code, or in the handbook.

**Do not enable Apple iCloud Drive**.

iCloud has the ability to store desktop and documents in iCloud. GitLab uses Google Drive for document and file storage, so please make sure this feature is disabled. This can be unchecked during installation or reconfigured later using the instructions below.

- [Company Policy - Data Classification Standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/data-classification-standard/)

### Laptop iCloud Drive: Configuration Steps

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/icloud/

1. From your Mac, choose Apple menu ** > System Settings**.
2. Click **(Your Name) Apple ID** in the top left corner, then click **iCloud**.
3. Under **Apps Using iCloud**, click **iCloud Drive**.
4. Turn off **Desktop & Documents Folders** or **Sync this Mac**.
5. Click Done.

- [Vendor Docs](https://support.apple.com/en-us/109344)

## Laptop Remote Management and Monitoring

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/management/

### Laptop Remote Management and Monitoring: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/management/

GitLab has a large and ever growing fleet of laptops (a.k.a. endpoints) that Corporate Security is responsible for maintaining.

We use endpoint management and fleet intelligence tools to help us meet our Zero Trust security policies and compliance needs.

### Laptop Remote Management and Monitoring: Mobile Device Management (MDM)

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/management/

The term "mobile device" is deceiving and actually refers to any "user" device including desktops, laptops, or phones that are enrolled and tracked. This is used for sending a configuration inventory export to the server with details about the hardware specifications, current versions, and a list of applications installed with the current version.

We use this data for asset management and to retroactively review that all machines are using up-to-date versions and configurations meet our compliance policy requirements.

We have the ability to push and automatically install software packages, and most importantly, the ability to remotely [wipe your laptop](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/) if needed.

All GitLab purchased laptops are enrolled in MDM during [onboarding](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/) or a laptop [refresh](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/#laptop-refreshes).

All GitLab laptops must be [wiped](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe) in the event they are lost or compromised during a security incident, and before they are [donated](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-donations), [returned](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-returns), or replaced due to a [repair](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-repairs/) or [refresh](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/#laptop-refreshes) with or without a [buyback](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-buybacks).

Your personal laptop should not be enrolled in MDM, and cannot be used for accessing GitLab accounts or business data. If you have a (rare) use case for a second laptop, see the [laptop procurement](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering) page.

### Laptop Remote Management and Monitoring: Endpoint Detection and Response (EDR)

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/management/

As a vendor platform, SentinelOne is monitoring real-time activity, and is similar in concept to the old days of antivirus and malware software that you used in the past, however it is built for modern day threats and is centrally monitored by Corporate Security and the Security Incident Response Team to allow us to respond to alerts of potential compromise.

This is only used for retroactive security investigations and we do not proactively monitor for your activity. In other words, it's not a "big brother" monitoring approach, it's for having as much forensic breadcrumb trail data as possible in the event that your computer is breached or for a legal hold matter. We have exemption policies in place for countries with stringent personal privacy laws.

* [SentinelOne Handbook Page](https://handbook.gitlab.com/handbook/security/corporate/systems/sentinelone)
* [Personal Privacy Audit Demo Slides](https://docs.google.com/presentation/d/1C2ufNXF28l0KTd5PPTkq1TjUWeWPI44VfwYbsvOzkns/edit)

### Laptop Remote Management and Monitoring: Legal Holds and Investigations

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/management/

If the team member is under an active Legal Hold or possesses material related to an active Company investigation, they must comply with the notice requirements. Failure to comply with an active Legal Hold may expose the team member or the Company to adverse consequences, including civil or criminal penalties and sanctions. Their obligation to follow the procedures outlined in the notice continues until the hold is lifted, even if they depart the Company. If the team member departs the Company, all Company devices and any material they're holding in accordance with any active Legal Hold Notice or active Company investigation should be turned over upon their departure.

### Laptop Remote Management and Monitoring: Exceptions

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/management/

Exceptions to this procedure will be tracked as per the [Information Security Policy Exception Management Process](https://handbook.gitlab.com/handbook/security/).

## Laptop Wireless Networks

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/networks/

### Laptop Wireless Networks: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/networks/

It is safe to connect to the wireless network at your home or a friend or family member's house.

- [Vendor Docs - Wi-Fi: Connecting to WiFi Networks](https://support.apple.com/guide/mac-help/use-the-wi-fi-status-menu-on-mac-mchlfad426fa/14.0/mac/14.0)
- [Vendor Docs - Wi-Fi: Status Symbols](https://support.apple.com/guide/mac-help/wi-fi-menu-icons-on-mac-mchlcedc581e/mac)

### Laptop Wireless Networks: Smart Home

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/networks/

There are security implications involved in the use of "smart home devices" such as Amazon Echo or Google Home. In rare instances these devices can record conversations you might not have intended them to record. Many smart home devices will provide a visual and/or auditory indicator to let you know they're activated; for many such devices, when they're activated, they're recording you and save a transcript of what you say while it's active.

If a smart home device is activated while you're verbalizing sensitive information, wait for it to turn off or manually turn it off. If you think a smart device may have been activated while verbalizing sensitive information, most smart home devices allow you to delete transcripts and recordings.

Please use your best judgement about the placement of these devices and whether or not to deactivate the microphone during sensitive discussions related to GitLab.

### Laptop Wireless Networks: Traveling

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/networks/

The safest wireless network when traveling outside of your house is using the hotspot on your phone if possible.

When connecting to a wireless network at a coffee shop or co-working space or hotel, you should use [NordLayer VPN](https://handbook.gitlab.com/handbook/security/corporate/systems/vpn) to establish a secure connection to avoid local network traffic interception.

**Security Best Practice:** When traveling in public spaces (ex. airports, airplanes, trains, etc.), it is a security best practice to disable Wi-Fi on your laptop until you need to use it. Even if you are not connected to a wireless network, your wireless chip is still scanning for networks "on the wire" and may try to connect to a familiar or known network.

- [System Guide - NordLayer VPN](https://handbook.gitlab.com/handbook/security/corporate/systems/vpn)
- [Vendor Docs - Wi-Fi: Using iPhone or iPad as Hotspot](https://support.apple.com/guide/mac-help/iphone-ipad-connect-mac-internet-mchl7594e36f/14.0/mac/14.0)
- Legacy Handbook Page: [Personal VPN](https://handbook.gitlab.com/handbook/tools-and-tips/personal-vpn/)

### Laptop Wireless Networks: Separate Network

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/networks/

Refer to the [network isolation guide](https://handbook.gitlab.com/handbook/security/network-isolation/) for setting up a dedicated WiFi so that your work laptop is isolated from other personal devices in your home network, including smart home devices and [home media servers](https://thehackernews.com/2023/03/lastpass-hack-engineers-failure-to.html).

## Laptop Passwords

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/passwords/

### Laptop Passwords: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/passwords/

This is a placeholder page. Please see the [GitLab Password Guideslines](https://handbook.gitlab.com/handbook/security/password-guidelines/) and [Password Standards Policy](https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/) pages.

## Laptop Personal Use

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/personal/

### Laptop Personal Use: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/personal/

We do allow team members to use their laptop for limited personal use (at their discretion) subject to any conflicting statements contained in any individual employment contracts or agreements, in line with the [Internal Acceptable Use Policy](https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/), including gaming or personal browsing. This includes social media, online banking and normal consumer applications. It is never a good idea to use your work computer for not-safe-for-work (NSFW) websites.

Our concerns usually start with websites that contain lots of popups, click bait, multiple pages of celebrity photos, or are susceptible to malware. In other words, you can view your Facebook news feed, however please avoid opening any advertisements. Please visit any of these kinds of websites on your personal phone or tablet since they are much less vulnerable to malware installation.

You'll be required to read the [Internal Acceptable Use Policy](https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy/) as part of the onboarding issue.

### Laptop Personal Use: Security Tools on Your Laptop

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/personal/

GitLab uses a variety of security tools to protect your laptop, control what can run on it, and proactively detect and remediate security threats. These tools collect information about your device, the software installed on it, and security events. Outside of Works Council countries, they also collect the URLs you visit. CorpSec uses this information to keep laptops secure and compliant, respond to threats, and investigate security incidents. It is not used to monitor your productivity or personal activity.

## Laptop Touch ID Biometrics

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/touchid/

### Laptop Touch ID Biometrics: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/touchid/

**Please enable Touch ID on initial setup.**

We use WebAuthn for 2FA at GitLab. In other words, you will be prompted for your biometrics (Face ID/Touch ID/fingerprint) or a security key (YubiKey, etc.) on a regular basis when signing into Okta and various web applications.

- [Vendor Docs - Using Touch ID on Mac](https://support.apple.com/guide/mac-help/use-touch-id-mchl16fbf90a/14.0/mac/14.0)
- [Vendor Docs - Touch ID and Password Settings on Mac](https://support.apple.com/guide/mac-help/touch-id-password-settings-on-mac-mchl319754b3/14.0/mac/14.0)

## Locking Laptop When Unattended

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/unattended/

### Locking Laptop When Unattended: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/unattended/

All GitLab team members must follow the **clean desk / clear screen** principle and keep their computers locked when not actively being used and any sensitive GitLab information must be stored and secured when not in use when working from a shared or public space.

In other words...

- Never leave your unlocked computer unattended.
- Activate the screensaver, lock the desktop, or close the lid.
- When possible, sign out or close active web browser sessions when finished.
- If using public [wireless networks](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/networks), you should disable WiFi on your laptop when not in use or when traveling to avoid network traffic interception or use Nordlayer VPN.

### Locking Laptop When Unattended: Screen Saver and Password Lock

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/unattended/

> **No Action Required:** This has been automatically configured by [Fleet](https://handbook.gitlab.com/handbook/security/corporate/systems/macos/), however verification is recommended.

- Set up a screen saver with password lock on your laptop with a timeout of 15 minutes (or less).
- Require password after screen saver starts after 5 seconds (or less).
- Disable password hints
- Configure login window to show a list of users and not the last signed in user

[Vendor Docs](https://support.apple.com/guide/mac-help/change-lock-screen-settings-on-mac-mh11784/mac)

## Laptop Software Updates

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/updates/

### Laptop Software Updates: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/updates/

We believe in staying up to date with security patches on all endpoint operating systems and installed software to mitigate the risk of exploitable vulnerabilities.

### Laptop Software Updates: What to Expect

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/updates/

When a new macOS version is released, it is first validated by our Security beta testers before it is rolled out to the fleet. Once it reaches your Mac, you will receive standard update notifications and will need to restart to finish installing by a deadline. Installing early, at a time that suits you, is always the smoother experience.

Plan for software updates to take 30-60 minutes. It is easiest to do this towards the end of your workday or work week, so you can save your work and close any application windows before restarting.

GitLab team members: for the full macOS update policy, including version requirements and enforcement timelines, see the internal handbook page [Approved Team Member Endpoint Operating Systems](https://internal.gitlab.com/handbook/security/corporate/operating-systems).

### Laptop Software Updates: Configuration Steps

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-security/updates/

You need to ensure that macOS is configured to perform automatic software updates for security patches.

All applications should regularly be checked for updates by navigating to the application name in the top left of the menu bar and choosing the `About` or `Check for Updates` option (varies by application).

If you use `brew` or a package manager, it can keep your [software updated automatically](https://docs.brew.sh/FAQ#how-do-i-update-my-local-packages).

- [Vendor Docs - Apple MacOS](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac)
- [Vendor Docs - Brew Packages](https://docs.brew.sh/FAQ#how-do-i-update-my-local-packages)
- [Vendor Docs - 1Password](https://support.1password.com/update-1password/)
- [Vendor Docs - Chrome](https://support.google.com/chrome/answer/95414?hl=en&co=GENIE.Platform%3DDesktop)
- [Vendor Docs - Slack](https://slack.com/help/articles/360048367814-Update-the-Slack-desktop-app)
- [Vendor Docs - VS Code](https://code.visualstudio.com/docs/setup/setup-overview#_update-cadence)
- [Vendor Docs - Zoom](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060716)

## Laptop Vendor Information

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-vendors/

We work with a limited number of trusted hardware vendors globally to ensure a high level of quality and support. Below are our guidelines for selecting or current vendors and potentially onboarding new ones.

#### Laptop Vendor Information: Laptop Vendor Selection Criteria

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-vendors/

When selecting laptop vendors, CorpSec weighs factors like privacy, security, availability, and compliance to ensure we choose reliable suppliers for team member devices.

By its very nature, GitLab has historically been very open as a company, starting as open source and migrating from a group of coders with their own laptops to an organization that needs to protect not just their own corporate data but customer data as well.

Having developed a Data Classification Policy and currently implementing Zero Trust, we've had to make adjustments in laptop recommendations.

Our laptop vendor selection criteria is as follows:

##### Laptop Vendor Information: Team member need

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-vendors/

The main need centers around processing power and the operating system support for required workloads. Most modern systems meet the processing power needs of our team members.

##### Laptop Vendor Information: Security needs

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-vendors/

GitLab needs the ability to ensure a secure and stable platform. From an operating system perspective, macOS and Linux meet these needs. Ubuntu LTS is the only approved Linux distribution due to its stability and rapid response time when it comes to patching security flaws. See the [Approved Operating Systems](https://internal.gitlab.com/handbook/security/corporate/operating-systems/) page for details.

##### Laptop Vendor Information: Compliance needs

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-vendors/

To meet compliance standards, we restrict sensitive data access to company issued laptops with monitored software. This approach allows us to demonstrate compliance to internal and external auditors. We use macOS (Apple) and Linux (Dell) systems to ensure security compliance, including regular system patching and firmware updates for Linux devices.

This simplifies the ability to support customers which may impose restrictions on team members working in support roles for that customer solely based upon the hardware they are using.

##### Laptop Vendor Information: Logistics needs

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-vendors/

To be able to use a laptop vendor, we have to be able to purchase and ship hardware to our team members, regardless of where they live.
Therefore the vendors should be able to handle most, if not all shipping requirements globally.

Our current hardware vendors are: CDW for US requests. Presidio for EMEA requests. Sycomp for most other regions.

GitLab laptops that are purchased from our vendors will come with GitLab branded asset labels by default. Please refer to this issue for more information on GitLab asset labels. [GitLab Branded Laptop Labels](https://gitlab.com/gitlab-com/it/end-user-services/issues/laptop-issue-tracker/-/issues/914)

## Laptop Wipe (Factory Reset) Process

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/

### Laptop Wipe (Factory Reset) Process: Overview

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/

Laptop wipes must be performed via [scheduling an appointment](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/#schedule-a-wipe) with an IT analyst to wipe the machine and re-install the base operating system, and remove any and all software and configurations that were supplied by GitLab.

Laptops must be wiped with Fleet, for both [macOS](https://handbook.gitlab.com/handbook/security/corporate/systems/macos/) and [Linux](https://internal.gitlab.com/handbook/security/corporate/tooling/fleet/). Using these tools ensures a clean disk wipe is performed and GitLab can retain evidence of the disk wipe.

**Under no circumstance should you perform your own disk wipe** unless you are doing so at the request of IT to troubleshoot a technical problem with the laptop. If GitLab discovers that a device has not been wiped according to policy, GitLab may act to enforce a remote wipe without notice.

### Laptop Wipe (Factory Reset) Process: Schedule a Wipe

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-wipe/

[Click here to find a time that suits you.](https://app.reclaim.ai/m/it-eus-laptop-wipes/laptop-wipes)

# Software access and accounts

## Access Requests (ARs)

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

Access Requests are owned by the IT team, while onboarding, offboarding and internal transition requests are owned by the People Operations Team.

If you have any access requests related questions, please contact us via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### Access Requests (ARs): Requesting Access in Lumos

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

Most access requests are now made through the [Lumos App Store](https://app.lumosidentity.com/app_store) rather than by opening an issue. Lumos automatically routes the request to your manager, the system owner, and any other required approvers, and provisions the app automatically where automation exists.

#### Access Requests (ARs): Create an access request

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

1. Open Lumos from the Okta tile or the Slack sidebar.
1. Select the app from the list.
1. Provide the following:
   - Who the access is for
   - Permission needed
   - Access length
   - Business justification — "why" the access is needed

You can also request access directly in Slack: find the Lumos app, click **Request Access**, then select the app, permission, and target user. Lumos notifies you when all approvals are complete and access is granted.

#### Access Requests (ARs): Check the status of a request

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

Open the *Messages* tab of the Lumos Slack app. Every request you have made appears there and updates dynamically as its status changes.

#### Access Requests (ARs): Approve a request

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

Open the notification in Slack or email, or visit Lumos from the Okta tile, then approve, comment, or deny. You can click **Edit** on the Slack approval to change which groups the user is being added to before approving.

Not every application is in Lumos yet — we are migrating the tech stack iteratively, prioritising apps with provisioning automation and high request volume. If the app you need is not listed, use the issue templates below.

See the [Lumos Access Request Guide](https://handbook.gitlab.com/handbook/security/corporate/systems/lumos/ar/) for screenshots and the full process, including how to request that an app be added to the Lumos App Store.

### Access Requests (ARs): Access requests related pages

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

- [Frequently asked questions](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/#application-specific-templates)
- [Tech Stack](https://handbook.gitlab.com/handbook/business-technology/tech-stack-applications/)
- [Baseline Entitlements](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/baseline-entitlements/)
- [Temporary service providers access requests and onboarding](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/temporary-service-providers/)

### Access Requests (ARs): Get Started

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

All open and closed ARs can be found in the [access-requests project](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/), and you can create a new issue [here](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new).

When creating a new AR, you'll be given the option to chose from various templates to help you figure out exactly what additional information is needed to fulfil your request and if additional approvals are required.
**We made sure to add all the required lables for each issue type, it's possible that we missed something so please make sure to double check your request before submitting it**

While there are a large number of templates available, they typically fall into one of the categories below.

*A full list of all available templates cane be found [here](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/tree/master/.gitlab/issue_templates)*

#### Access Requests (ARs): Individual or Bulk Access Request

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

[Individual or Bulk Access Requests](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Individual_Bulk_Access_Request) should be used if none of the other templates match what you are looking for.

You can use this template to request access for individuals or multiple people, as long as all the people are requesting access to the same systems. Create multiple issues if multiple people require access to different systems.

#### Access Requests (ARs): Access Change Request

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

[Access Change Requests](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Access_Change_Request) are logged when a team member no longer requires access to a currently provisioned system or no longer requires the same level of access (downgraded access from admin to user etc).
Refer to [`For Total Rewards Analysts: Processing Promotions & Compensation Changes`](https://handbook.gitlab.com/handbook/people-group/promotions-transfers/) section of the GitLab handbook for additional information.

It is important to note that while Okta has provisioning/deprovisioning automation in place, this is not a complete/accurate reflection of access provisioning and deprovisioning.
Okta has been configured to assign integrated/implemented applications based on a user's role/group.
This makes applications accessible via Okta but users may still have the ability to access the systems directly.
Refer to [Okta Application Stack](https://handbook.gitlab.com/handbook/business-technology/tech-stack-applications/) for a list of applications set up in Okta.

#### Access Requests (ARs): Application-Specific Templates

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

These issues relate to access to or withing specific applications and services. For example, you can use the [1Password Request Form](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=1Password_Request) to modify existing vaults and groups, or to create new ones.

#### Access Requests (ARs): Admin (Black) Accounts

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

We support the provisioning of admin access to various core services, such as Okta, 1Password, and Google Workspace. This proccess typically first involves requesting the [creation of an admin account](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Admin_Black_Account_Creation) with a new email address.
Once the admin account has been created, additional ARs need to be submitted for admin access to specific services.

- [Admin (Black) Acount](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Admin_Black_Account_Creation)
- [1Password Admin](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Admin_Black_Account_Role_1Password)
- [AWS Admin](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Admin_Black_Account_Role_AWS)
- [Google Workspace Admin](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Admin_Black_Account_Role_GoogleWorkspace)
- [Okta Admin](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?description_template=Admin_Black_Account_Role_Okta)

#### Access Requests (ARs): Name Change Request

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

You can use [this template](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/blob/master/.gitlab/issue_templates/Name_change_request.md) when you want to change your preferred name. We will then work with the People Ops team to update your name across all systems and provide you with a new email address.

#### Access Requests (ARs): Baseline Entitlements

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

These issues help us assign the appropriate access to new-hires. These are created automatically for many roles and don't typically require additional approvals. However, if the automation does not create the issue, it is the responsibility of the new-hire's manager to manually create the issue.

A list of baseline issue templates can be found [here](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/tree/master/.gitlab/issue_templates/role_baseline_access_request_tasks) and can be freely customized.

For additional support when creating Baseline Entitlement Requests, please contact us via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### Access Requests (ARs): Working on Access Requests

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

#### Access Requests (ARs): Department Access Request Boards

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

- If you need additional labels or have suggestions for improving the process until we can fully automate, please [open an issue](https://gitlab.com/gitlab-com/it/end-user-services/issues/it-help-issue-tracker/-/issues/new).
- ARs are auto-assigned and auto-labeled when possible by department. In some cases, there are multiple provisioners per tool. If a template cannot be auto-assigned, Business Technology will provide a board where the provisioners can review their department's issues by label (ie `dept::to do`. It is up to the department to manage the workflow on who works the issues to completion.
- **Moving an issue from one column to another will remove the first label (per the column header) and add the second label. Please use caution when moving issues between columns.**
- Departments can check their outstanding access request issues by viewing their board below.

1. [Data](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319045)
1. [Finance](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319048)
1. [Infra](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262513)
1. [IT](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262521)
1. [Legal](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319051)
1. [PeopleOPs](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1318841)
1. [Prod+Eng](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319057)
1. [Marketing](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1284066)
1. [Sales](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262518)
1. [Security](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319052)
1. [Support](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319053)

### Access Requests (ARs): Adding Access Request Process for a new item in the Tech Stack

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

If you need to initiate an Access Request process for a new item in the tech stack:

1. Confirm the tool is added to the [tech stack](https://handbook.gitlab.com/handbook/business-technology/tech-stack-applications/)
1. Confirm a team member is included as the `provisioner` `deprovisioner`
1. Document the requirement to submit an Access Request in any relevant handbook pages

### Access Requests (ARs): Additional help

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/

- Please @ mention `@gitlab-com/gl-security/corp/helpdesk` in the issue, with no particular SLA.
- If your request is urgent, please contact us via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

## Access Requests (AR) Services

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

Access Requests are owned by the Corporate Security Helpdesk team. All onboarding, offboarding and role change (career mobility) requests are owned by the People Connect Team.

If you have any access requests related questions, please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

- [FAQs](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/)
- [Baseline Entitlements](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/baseline-entitlements/)
- [Temporary service providers access requests and onboarding](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/temporary-service-providers/)

### Access Requests (AR) Services: Issue Trackers

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

- **Team Members (use this by default):** [Access Request Issue Tracker](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues)
- **Temporary Service Providers:** [Lifecycle Issue Tracker](https://gitlab.com/gitlab-com/temporary-service-providers/lifecycle/-/issues)
- **Employment Onboarding:** [Employment Issue Tracker](https://gitlab.com/gitlab-com/team-member-epics/employment/-/issues/?sort=created_date&state=opened&label_name%5B%5D=onboarding&first_page_size=20)
- **Employment Career Mobility:** [Employment Issue Tracker](https://gitlab.com/gitlab-com/team-member-epics/employment/-/issues/?sort=created_date&state=opened&label_name%5B%5D=career-mobility&first_page_size=20)
- **Employment Offboarding:** [Employment Issue Tracker](https://gitlab.com/gitlab-com/team-member-epics/employment/-/issues/?sort=created_date&state=opened&label_name%5B%5D=offboarding&first_page_size=20)

### Access Requests (AR) Services: Team Member Issue Templates

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

Please submit a team member access request by selecting the appropriate application-specific form [here](https://gitlab.com/gitlab-com/team-member-epics/access-requests). If there isn't a specific application request form for your needs (like Adobe, Slack, or Zoom), you can use the Individual or Bulk Person Access request.

### Access Requests (AR) Services: Role Based Entitlements

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

- Role based entitlements are a pre-approved set of permissions that are granted to all people in a role. Make sure that whatever set of permissions you are adding to these templates should be granted to anyone with that role.

- Role based entitlements need to be approved only once, when the template is created, and they don't need to be approved again on a case-by-case basis.

- These templates cannot be edited to remove or add extra permissions once created, unless those changes are approved by a manager (or higher) of the team the role belongs to. Note that an approval is still required even if a change comes from a manager or higher on a baseline entitlement template to mitigate the risk of a permission change being pushed through by a single team member.

- We have decided to remove all SOX applications from the Role-Based Entitlements templates.  Therefore, any access that is requested for our SOX-in-scope systems should follow the standard A/R process outlined here in our [handbook](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/access-requests/#how-do-i-choose-which-template-to-use).  The impact to you is for any access going forward that was granted automatically via a role based entitlement will now need to be requested via a standard A/R so we can ensure approvals are properly captured.

- Please note when editing an existing template or creating a new one do not include access of any kind to a rolebased access template.  Full listing of SOX applications can be found [here](https://gitlab.com/groups/gitlab-com/internal-audit/-/wikis/IT-General-Controls)

### Access Requests (AR) Services: Need help?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

- Please mention `@gitlab-com/business-technology/end-user-services` in the issue, with no particular SLA.
- If your request is urgent, post a link to your access request via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### Access Requests (AR) Services: Working on Access Requests

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

#### Access Requests (AR) Services: Department Access Request Boards

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

- If you need additional labels or have suggestions for improving the process until we can fully automate, please [open an issue](https://gitlab.com/gitlab-com/it/end-user-services/issues/it-help-issue-tracker/-/issues/new).
- ARs are auto-assigned and auto-labeled when possible by department. In some cases, there are multiple provisioners per tool. If a template cannot be auto-assigned, Business Technology will provide a board where the provisioners can review their department's issues by label (ie `dept::to do`. It is up to the department to manage the workflow on who works the issues to completion.
- **Moving an issue from one column to another will remove the first label (per the column header) and add the second label. Please use caution when moving issues between columns.**
- Departments can check their outstanding access request issues by viewing their board below.

1. [Data](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319045)
1. [Finance](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319048)
1. [Infra](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262513)
1. [IT](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262521)
1. [Legal](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319051)
1. [PeopleOPs](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1318841)
1. [Prod+Eng](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319057)
1. [Marketing](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1284066)
1. [Sales](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262518)
1. [Security](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319052)
1. [Support](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319053)

### Access Requests (AR) Services: Tech Stack Changes

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/

If you need to initiate an Access Request process for a new item in the tech stack:

1. Confirm the tool is added to the [tech stack](https://handbook.gitlab.com/handbook/business-technology/tech-stack-applications/)
1. Confirm a team member is included as the `provisioner` `deprovisioner`
1. Document the requirement to submit an Access Request in any relevant handbook pages

## Access Requests FAQ

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services/faq/

This is a placeholder page. Please see the links below for any child pages that exist.

## Access Requests (AR) in Compass FAQs

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

### Access Requests (AR) in Compass FAQs: Need help?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

- Submit and track access requests through **Compass** — either the Compass app in Slack (type "Compass" in the top search bar to find it) or the Compass web app (accessible via Okta).
- If your request is urgent, please contact IT via the Compass app in Slack or it-help@gitlab.com.

### Access Requests (AR) in Compass FAQs: I need access

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

#### Access Requests (AR) in Compass FAQs: My AR request has been open for a while, how can I get traction on it?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

1. Check the status of your request in Compass (Slack app or web app) — the ticket will show where it is in the ToDo/Progress/Waiting On Another Team flow.
2. Confirm the ticket includes the system/vault/group/project you need access to plus the role or permissions needed.
3. Manager approval, where required, is now handled directly within the ticket itself in Compass — check the ticket to confirm whether it's awaiting your manager's approval, and follow up with them there if needed.
4. If the ticket has been approved but is still awaiting provisioning, follow up with the provisioning team via the ticket, or find their Slack channel in our [Tech Stack](https://techstack.gtlb.com/).
5. If you're stuck, reach out to IT via the Compass app in Slack or it-help@gitlab.com.

#### Access Requests (AR) in Compass FAQs: So you need access to a system or a group/vault?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

1. Submit your request through **Compass** — either the Compass Slack app or the Compass web app (via Okta). This creates an ticket for your request.
2. Do not submit a request for anything that is part of a baseline entitlement unless it got missed during onboarding.
    1. [All team members baseline entitlements](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/baseline-entitlements/#baseline-entitlements-all-gitlab-team-members)
    2. [Role-based baseline entitlements](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/tree/master/.gitlab/issue_templates/role_baseline_access_request_tasks)
3. Necessary approvals (e.g., manager approval) are requested and captured within the ticket itself — no separate labels or GitLab Access Requests.
4. The ticket will route to the appropriate provisioning team automatically. You can also check who provisions access to a given system in our [Tech Stack](https://techstack.gtlb.com/).

#### Access Requests (AR) in Compass FAQs: Do I need manager approval? Sometimes

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

You don't need manager approval if you are requesting the following:

1. An internal team member being added to a Google Workspace email alias or group (unless that group provides permissions to Google Cloud Platform)
2. An internal team member being added to a Slack group
3. Something included in your role-based entitlement

Where manager approval is required, it is requested and tracked automatically within the Compass ticket.

#### Access Requests (AR) in Compass FAQs: I need access to the Rails or database production console (grpd)

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

Please use Teleport to request temporary access to either
[the Rails console](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/teleport/Connect_to_Rails_Console_via_Teleport.md) or
[the database console](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/teleport/Connect_to_Database_Console_via_Teleport.md).

#### Access Requests (AR) in Compass FAQs: I need access to version.gitlab.com

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

You might already have it: [Test if you have a dev account.](https://dev.gitlab.org/)

- If you need a dev account, submit a request through Compass (Slack app or web app via Okta).
- If you have a dev account, go to [version](https://version.gitlab.com/users/sign_in) and login with GitLab and authorize them to use your credentials.

#### Access Requests (AR) in Compass FAQs: I need access to Zendesk as a Light Agent

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

You don't need to submit an access request for Zendesk light access. [Follow the instructions to get access by email](https://handbook.gitlab.com/handbook/support/internal-support/)

#### Access Requests (AR) in Compass FAQs: I need to add an email alias, or name change

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

Please submit your request through Compass (Slack app or web app via Okta) for any email alias additions or name changes.
There are no restrictions on what can be requested, or how many, but please include a short explanation for the addition or change. Some alias requests may be denied if deemed inappropriate or at the discretion of operations.

While this application automation will take place in Okta, "true" system provisioning and deprovisioning will still need to be manually completed within the impacted systems.

#### Access Requests (AR) in Compass FAQs: Closing outdated access requests

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

It is expected that an access request will be completed as soon as possible (7 days).

Tickets that remain open past 7 days from creation may be automatically closed to reduce stale requests and clear out the backlog. Team members will be notified on the ticket three times if it is being automatically closed, along with next steps for any remaining tasks.

Please note: as the process has moved to Compass, we'll continue to refine and confirm the specifics of this auto-closing behavior in the new system.

#### Access Requests (AR) in Compass FAQs: I need to remove an existing access

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/frequently-asked-questions/

Submit a request through Compass (Slack app or web app via Okta) specifying which access and which person needs to be removed.

## 2FA and Password Account Resets for Team Members

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/account-resets/

This is a placeholder page. Please see the links below for any child pages that exist.

## Okta

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

### Okta: What is Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

From the Okta website

> Okta is the foundation for secure connections between people and technology.
> It's a service that gives employees, customers, and partners secure access to the tools they need to do their most important work.

In practice - Okta is an Identity and Single Sign On solution for applications and Cloud entities.
It allows GitLab to consolidate authentication and authorisation to applications we use daily through a single dashboard and ensure a consistent, secure and auditable login experience for all our GitLab team members.

#### Okta: How is GitLab using Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

GitLab is using Okta for a few key goals:

- We can use Okta to enable Zero-Trust based authentication controls upon our assets, so that we can allow authorised connections to key assets with a greater degree of certainty.
- We can better manage the login process to the 80+ and growing cloud applications that we use within our tech stack.
- We can better manage the provisioning and deprovisioning process for our users to access these application, by use of automation and integration into our HRIS system.
- We can make trust and risk based decisions on authentication requirements to key assets, and adapt these to ensure a consistent user experience.

#### Okta: What are the benefits to me using Okta as a user?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

- A single Dashboard that is provided to all users, with all the applications you need in a single place.
- Managed SSO and Multi-Factor Authentication that learns and adapts to your login patterns, making life simpler to access the assets you need.
- Transparent Security controls with a friendly user experience.

#### Okta: What are the benefits to me as an application administrator to using Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

- Automated provisioning and group management
- Ability to transparently manage shared credentials to web applications without disclosing the credentials to users
- Centralised access for users, making it easy to add, remove and change the application profile without the need to update all users.

### Okta: How do I get my Okta account set up?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

All GitLab team members will have an Okta account set up during onboarding. You should receive an activation email in your personal email account before your start date. Please follow the steps in the email to activate your Okta account.

Once you’ve signed in to Okta, access your work Gmail and look for a 1Password activation email titled "Welcome to 1Password!" to set up your account.

  <h3>Important:</h3>
  <p>Follow our [IT Onboarding Guide](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/) closely to ensure that your Okta account is configured correctly</p>

GitLab requires all team members to use either Biometrics or a YubiKey as your [Okta authentication](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices/#mobile-passkey-and-yubikey-setup)

### Okta: Device Trust

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

Okta Device Trust ensures that team members are acccessing Okta applications from a managed device. For additional details and timelines, please see the [internal handbook](https://internal.gitlab.com/handbook/it/okta-device-trust/).

### Okta: Adding New Applications to Okta

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

Create a [new CorpSec issue](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/issues/new?description_template=okta_app_change) and tag `@gitlab-com/gl-security/corp/identity`

Okta is currently configured with assigned groups/roles based on a team member's role/group.
Refer to the [Access Change Request](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/) section of the handbook for additional information on why an application may not be available in Okta.

#### Okta: How do I get my application set up within Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

If you are an application owner please submit an [Okta app change issue](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/issues/new?description_template=okta_app_change) on the Okta project page for your application.
We will work with you to verify details and provide setup instructions.

#### Okta: I have an application that uses a shared password for my team, can I move this to Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

Yes you can!
Submit a [new application setup issue](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/issues/new?description_template=okta_app_change) on the Okta project page for your application.
We will work with you to verify details and provide setup instructions.

If you are having problems with being asked for multiple MFA authentications during the day, please [log an issue](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/issues/new), tag `gitlab-com/gl-security/corp/identity`, and we can look into it.

#### Okta: Why does GitLab.com ask for an additional MFA when I login via Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

Your gitlab.com account will have 2FA installed as required by our policy.
Note that the 2FA for GitLab.com is different to the MFA you use to log into Okta.
[This issue](https://gitlab.com/gitlab-com/gl-infra/infrastructure/issues/7397) has been opened to propose a solution.

### Okta: Where do I go if I have any questions?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/

- For Okta help, setup and integration questions: Please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

## Okta FAQs

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Below are frequently asked questions about Okta and GitLab's implementation of it. If you have an additional question that is not listed here, please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### Okta FAQs: How do I use Okta to log into an application?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

1. Visit [gitlab.okta.com](https://gitlab.okta.com) and you'll see a list of applications available to you.
2. Search for the application you want to log into and then click on it.
3. This will open a new tab and should automatically log you in.

*If you are having issues logging into an application with Okta SSO, please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com. Do include a screenshot of the error that you're seeing.*

### Okta FAQs: How will Okta support GitLab's account creation?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

The activation workflow is triggered by the creation of account within Workday.

### Okta FAQs: Which browsers does Okta work on?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Okta supports Firefox, Safari and Chrome.

### Okta FAQs: What is a plugin?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Plugins are applications that can easily be installed and are used as a part of a web browser.

### Okta FAQs: Do I have to use a plugin?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

GitLab is using Secure Web Authentication (SWA) for many of its apps, and the Okta plugin is necessary to work with these applications. For applications that support SAML, the Plugin is not necessary. GitLab recommends all users install the browser plugin as required.

### Okta FAQs: Is it safe to install the Okta plugin?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Yes, the Okta plugin is very safe to install.

### Okta FAQs: How do I create a new tab?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

To create a new tab, click on the '+' sign next to the last tab. You will be asked to enter a new tab name (for example, "Personal"). Enter the new name of the tab and click save to create it.

### Okta FAQs: How many tabs can I have?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

You can have up to five tabs.

### Okta FAQs: How do I delete a tab?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

To delete a tab, you will need to move all applications out of that tab into another one.  Once the tab has been emptied you will see a Delete Tab option.  Select that option and your tab will be deleted.

### Okta FAQs: How do I request an app to be added?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

First, please open a [CorpSec Issue](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/issues/new?description_template=okta_app_change)

[All new software must go through Procurement](https://handbook.gitlab.com/handbook/finance/procurement/individual-use-software/) before being added to Okta.

**Things to consider before opening a request:**

- Has the Vendor Representative (AE, CSM) confirmed that SSO, SAML or SCIM is supported?
  - Please set up a call with a technical contact for the vendor and start an email thread to confirm available features for SSO and automated user management.
- How should user creation, updates, and deactivation be processed?
- Which groups of users need access to this? An exact list of existing Google groups or a list of users will be needed.
- **Timeline:** Please allow up to *4 weeks* for an application integration to be completed. If the request is urgent, please tag your manager and explain the urgency and requested date of completion.

### Okta FAQs: How do I request an app to be updated?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

First, please open a [CorpSec Issue](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/issues/new) and tag `@gitlab-com/gl-security/corp/identity` for Iteration planning and specification gathering. Application Update Requests are tracked via a [Change Management Issue](https://gitlab.com/gitlab-com/business-technology/change-management/-/issues/new?issue%5Bmilestone_id%5D=#) within the Business Technology team. Please use the `okta_existing_app_udate` template to ensure all required information fields are inputted.

### Okta FAQs: How can I change the order in which my apps appear?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

To change the order of your apps, click and hold on an app icon, then drag and drop the app to the location you would like it to be displayed.

### Okta FAQs: How do I move an app from one tab to another?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

To move an app from one tab to another, click and hold on the app icon, then drag and drop your app to the new tab.

### Okta FAQs: How do I remove an app?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Apps you've installed can be removed by hovering over the app and selecting the gear icon. In the app setting screen, you'll see the option to delete it. Apps issued by the GitLab Okta administrator cannot be removed, but there is a way to move the app out of sight. The best way to do so is to create a new tab to store unused and unwanted applications.

### Okta FAQs: What is a bookmark?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

A bookmark is a way to save the URL login of an app not currently available to you. When you create a new bookmark, your Okta dashboard will display an app icon to that app URL login. This bookmark will only store the URL, not your username and password.

### Okta FAQs: How do I add a bookmark?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

To add a bookmark, go to the "+Add Apps" button on the top right of your dashboard to open a search menu. Search for your app. If no app is found, Okta will display the option to create a bookmark.  Enter the URL of the app and the name of the bookmark you would like displayed. Click 'Add' button to create your bookmark.  Click on "Home" at the top of your dashboard to see your new bookmark.

### Okta FAQs: How do I Search an app if I can't remember which tab I put it on?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

At the top of your dashboard, you can find apps in the "Launch App" search bar. If you can't remember which tab your app is on, go to the Launch App search, type in the name of your app and select the name to open it when it appears.

### Okta FAQs: Does Okta store our information entered into apps?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

No, Okta only acts as an integrator to the various apps. The information that the user stores inside of the app, is not accessible by Okta. The usernames and passwords (user credentials) are encrypted using both an industry-­standard encrypted AES and a randomly generated symmetric key.

### Okta FAQs: What's the difference between SWA and SAML?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

**SWA** - A SWA integration provides single sign-on for apps that don't support proprietary federated sign-on methods; it works with any web-based app.  If your SWA app integration is successful, the following happens when end-users click the app chiclet:

- The username and password fields are populated.
- Users are signed in to the app automatically.

**SAML** - A SAML (Security Assertion Markup Language) integration provides Federated Authentication standards that allow end users one-click access to the app.
SAML is an XML-based standard for exchanging authentication and authorization data between an identity provider (IdP) such as Okta, and a service provider (SP).
If your Application supports SAML, then this is a better Authentication Protocol over SWA. When SAML is enabled Okta will be the Authentication provider for the application, also, this Authentication Protocol will give you more control over your users Authentication behavior.
Okta can authenticate to Cloud Applications using SAML Assertions, a "passwordless" assertion method that is authorised based on a trust decision from Okta based on its authentication policy. This reduces the exposure for credential leakage and eases auditability.

### Okta FAQs: How do self-service applications work with Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

There is an example of this in the Application configuration Video linked on the Okta page. In short, click on the Add Apps button, search for the App you want to request, and click the request button. As a best practice, link in the Access Request issue created so that the Application owner understands the requirements of the request!

### Okta FAQs: Can the apps be renamed or append their function?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Yes, we can add App Notes to each of the Apps, and will work through them to add intuitive labels. For an example, we have already enabled this on Workday and a few others. To configure Apps and improve your user experience, please see the Dashboard Tips video on the Okta main page.

### Okta FAQs: Is there a reason why my Application is not integrated via SAML2.0?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

There are applications that may need conversion to SAML. Please open a [Change Management Issue](https://gitlab.com/gitlab-com/business-technology/change-management/-/issues/new?issue%5Bmilestone_id%5D=#) to request the update.

### Okta FAQs: What is my username and password for GitLab Okta?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

At GitLab, your GitLab email address is your username. If you've forgotten your password, please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### Okta FAQs: How do I make a safe password?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Okta supports strong passwords through the use of password complexity rules and length, consistent with our password policy. Please follow [GitLab's Password Policy guidelines](https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/) to determine the rules.

### Okta FAQs: How does Multi-­factor Authentication (MFA) work?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Your user credentials are encrypted using both an industry-­standard encrypted AES and a randomly generated symmetric key. This key-­store, containing your symmetric encryption keys, is then encrypted with a master key that is held only in memory and only accessible to the Okta app.  At startup, the app is provided a master passphrase allowing it to access, decrypt, and store the master key in memory. A technical operations administrator at your company inputs the master passphrase. Only a select number of administrators know this master passphrase. As a result, attackers can only decrypt the data if they have the master key, private key, as well as the user's app context.

### Okta FAQs: Why do I have to input my password for some apps and not others?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

With Okta you can access your applications through a single, unified dashboard. Access to these applications is delivered through single sign-­on (SSO) technology via either Security Assertion Markup Language (SAML) or Okta's Secure Web Authentication (SWA) technology.

With SWA, you may need to enter your username and password upon the first use of that application. If an app requires you to make a password change, you should do so within the Okta dashboard. With SAML, Okta automatically passes on access via a token, so you don't need to manually make a change when the app requires an update.

### Okta FAQs: How do I change my password for an app?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

To change your password for a specific application, hover your mouse over the app's icon. Click the gear to go to settings, which should open a menu that gives you the option to change your password for that specific application.

If you are not able to update the username and password, contact GitLab Okta support or the IT Ops team.
Can I be confident my password is safe?
Yes, nobody (including GitLab administrators or IT support) have access or visibility into your password data.

### Okta FAQs: Where & how is my username and password stored?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Okta uses strong encryption to secure data and uses strong (256-­bit AES) encryption for username and password credentials. This information is stored and maintained by Okta.

### Okta FAQs: How long does my login last until I need to re-authenticate?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Okta has two controlled re-authentication parameters -- Factor Lifetime and Session Lifetime.

Factor Lifetime: Setting a factor lifetime is a way for end users to sign out for the amount of time noted in the Factor Lifetime and not have to authenticate again with MFA at the next sign in. End users must check a box to confirm that the setting should be applied. We have configured this to be 15 minutes. If you are logging on with a machine that isn't your usual device, make sure you don't check this button!

Session Lifetime: The maximum idle time before an authentication prompt is triggered. We have configured this to be 4 hrs.

If you are having issues with excessive authentication requests, please [log an issue](https://gitlab.com/gitlab-com/business-technology/change-management/) and we will investigate.

### Okta FAQs: Can my GitLab Okta admin see my login information?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

The GitLab administrator can see your username, but he or she does not have access to your password or any other credentials or devices you use to authenticate.

### Okta FAQs: Will Okta support our password policy?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Yes, Okta has been configured such that - it adheres to the GitLab password policy and restrictions.

### Okta FAQs: Any app that is already integrated and existing in Okta can be deleted from 1Password?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Yes, once you've put the credentials in Okta, you may delete it from 1password.

### Okta FAQs: Is it acceptable to continue using Google Oauth login for some of the apps (with its own 2FA)?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Yes, this is fine. Our end state will be to use Okta for most/all applications, but in the meantime existing authentication methods are fine. Once we have broader user adoption of Okta, we'll be taking on migration of some of these apps to use Okta instead of Google OAuth, where this makes the most sense.

### Okta FAQs: Will Okta only be used for work-related credentials?  If so, how will it be enforced?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

At this time there is nothing stopping someone from using personal credentials. See the video created about configuring Apps for more details.

### Okta FAQs: Does Okta have any visibility into MFA?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

MFA is strictly enforced on Okta. This acts as a gateway to the services it manages.  So those services, in effect require MFA via Okta login.

### Okta FAQs: Will Okta be used to prevent logins from particular devices or conditions?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Yes, via Okta Device Trust and IP-based controls based on threat intelligence feeds.

### Okta FAQs: Why does my Okta session expire but some of the apps are still open?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Okta does not log you out of your applications even though you might be logged out of your Okta session.

### Okta FAQs: What happens if Okta goes down?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Okta is built on an "Always On" architecture. However, if their services were to go down, you would not be able to log in to your GitLab Okta platform and access your applications via Single Sign‐On. However, some applications might still be accessible through a direct link.
When Okta is down, basically GitLab will be down. Any mitigation strategy would enlarge our security surface area.

### Okta FAQs: What is our policy if Okta is down? Should employees wait or is there a backup plan?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

When Okta is down, we are down. Any mitigation strategy would enlarge our security surface area.
Okta is built on an "Always On" architecture. However, if their services were to go down, you would not be able to log in to your GitLab Okta platform and access your applications via Single Sign‐On. However, some applications might still be accessible through a direct link.

### Okta FAQs: Who do I contact in case of Okta emergencies?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Please contact IT via the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### Okta FAQs: Is there any automated reporting?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

No, this does not exist within Okta.  But this should be something security automation team can help with. There are some automated security notifications already enabled for things like MFA or password changes, as well as connections from new and unrecognised devices. GitLab is able to perform reporting on these based on built-in reporting.

### Okta FAQs: What are some things Okta won't be able to do yet?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

Automating access requests is one such thing. Manager approval is not possible with Okta as yet. We are working towards other ways and means to achieve this.

### Okta FAQs: Does Okta integrate with a VPN provider that allows all team members to use a company-wide VPN?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

There is capacity to do this, but further research is needed to understand the application use case for this. At this stage, requirement for VPN is not enabled.

### Okta FAQs: For those who used a GitLab personal account when onboarded, what happens at offboarding?

Source: https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/okta-enduser-faq/

For users who started prior to 2020-03-23, they are removed from GitLab groups. When offboarding happens, your Okta account and related accounts are deactivated.

# Passwords

## GitLab Password Standards

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

### GitLab Password Standards: Purpose

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

This document outlines information security password standards intended to protect GitLab information systems and other resources containing confidential (Red and Orange) GitLab data from unauthorized use, where technically feasible.

### GitLab Password Standards: Scope

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

Applies to all GitLab team members, contractors, advisors, and contracted parties interacting with GitLab computing resources and accessing confidential data.

### GitLab Password Standards: Roles & Responsibilities

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

| Role  | Responsibility |
|-----------|-----------|
| GitLab Team Members | Responsible for adhering to the requirements outlined in this standard |
| Security | Responsible for defining and monitoring implementation of these standards for critical applications |
| Security Management (Code Owners) | Responsible for approving significant changes and exceptions to these standards |

### GitLab Password Standards: Standard

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

Constructing secure passwords and ensuring proper password management is essential. GitLab's password standards are based, in part, on the recommendations by [NIST 800-63B](https://pages.nist.gov/800-63-3/sp800-63b.html). To learn what makes a password truly secure, read this [article](https://medium.com/peerio/how-to-build-a-billion-dollar-password-3d92568d9277) or watch this [conference presentation](https://www.youtube.com/watch?v=vudZnjp5Uq0&t=19183) on password strength.

**Note: If a system cannot support a specific configuration in this standard due to technical limitations, the configuration must be set to the closest possible setting that matches this standard. An exception must be opened [here](https://gitlab.com/gitlab-com/gl-security/security-assurance/governance-and-field-security/governance/security-governance), and an associated risk rating and exception review timeline will be assigned in accordance with the matrix in the request issue.**

#### GitLab Password Standards: Password Requirements

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

- Minimum Length = 12 characters
- Special Characters = No
- Password Reuse = No
- Password expiration = No
- Multi-factor authentication (MFA) = Yes, whenever possible

To make a secure password you can remember, consider using a [combination of 5 or more random words](https://medium.com/peerio/how-to-build-a-billion-dollar-password-3d92568d9277#67c2) or [generate in 1Password](https://handbook.gitlab.com/handbook/security/corporate/systems/1password/) and store. This helps ensure the password isn't easily guessable and will be unique across sites.

#### GitLab Password Standards: Password Management

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

- Passwords are to be kept private and secured.
- Individual account passwords are not to be shared.
- Passwords are not to be stored in clear text or be written down.
- Password "hints" are not to be used. If a password is forgotten, a mechanism must be in place to replace a password/passphrase with sufficient controls to verify the identity of the requester of the password reset.
- Passwords must be stored in a way that is resistant to offline attacks and must be salted and hashed using a suitable one-way key derivation function.
- If a password is required to be stored, it must be stored within an approved password or secrets manager.
- If an account or password is suspected to have been compromised, immediately report the incident to Security and promptly follow instructions.

#### GitLab Password Standards: System Password Configuration Requirements

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

- For systems where a password can be configured the minimum password length needs to be set to 12 characters.
- The use of special characters is not required or even recommended.
- If a particular system requires a password history, configuration should be set for 25 remembered passwords.
- Passwords are not acceptable if they match the subsequent patterns, and must be checked against commonly used or expected patterns, including: known breached password lists, dictionary words, repetitive or sequential characters, or context specific words such as the name of the service, username, or derivatives thereof.
- System administrators of applications and/or devices must change default passwords.
- System administrators need to enable password strength on third party applications and/or tools, where applicable.
- For applications where a password is the only source of authentication, a password must be expired within a maximum of 90 calendar days.
- Systems should monitor and log failed login attempts.
- Information related to authentication failed login attempts need to be recorded within the application logs if technically feasible; such as: name, date, number of failed attempts, unique log identifier.
- Repeated failed login attempts need to trigger a temporary account lockout after 10 failed attempts. If the particular system will not support lockout after 10 attempts or less, the lockout needs to be configured to the minimum value allowed by the system. The lockout may end after a designated period of time, or require a manual unlock, depending on the profile of the application.
- [Multi Factor Authentication](https://en.wikipedia.org/wiki/Multi-factor_authentication) (MFA) must be enforced.

#### GitLab Password Standards: Multi Factor Authentication (MFA or 2FA)

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

All GitLab team members are required to use [Multi-Factor Authentication](https://www.cisa.gov/resources-tools/resources/multi-factor-authentication-mfa) (MFA). Usage of MFA by GitLab team members is **required** for access to the production environment.

The table below ranks authenticator types by assurance level. 
Not all MFA methods offer equivalent protection. The key security distinction is **phishing resistance**: whether authentication is cryptographically bound to the relying party origin, making credentials impossible to replay against a spoofed site. 

GitLab team members should use the strongest method available to them.

| Assurance | Authenticator | Examples | Factor(s) (Have / Know / Are) | Phishing-Resistant | Hardware-Protected | Device-Bound | User-Verifying | Vulnerable To |
|---|---|---|---|:---:|:---:|:---:|:---:|---|
| **High** | FIDO2 Roaming Authenticator | YubiKey (FIDO2 mode), Google Titan | Have + Are or Know | ✅ | ✅ | ✅ | ✅ | Physical theft or loss |
| **High** | FIDO2 Platform Authenticator | Touch ID, Face ID, Windows Hello, Android Fingerprint | Have + Are or Know | ✅ | ✅ | ✅ | ✅ | Device compromise, physical access |
| **High** | Okta FastPass (biometric or PIN) | Okta Verify + FastPass | Have + Are or Know | ✅ | ✅ ¹ | ✅ | ✅ | Device compromise; device-presence-only mode does not satisfy MFA |
| **High** | Synced Passkey | 1Password, iCloud Keychain, Chrome/Google Password Manager | Have + Are or Know ² | ✅ | ❌ | ❌ | ✅ | Sync account or vault compromise |
| **Medium** | Push Notification | Okta Verify Push | Have (+ Are) ³ | ❌ | ✅ ¹ | — | ✅ | AiTM phishing, MFA fatigue (push bombing) |
| **Medium** | Hardware OTP Token | YubiKey OTP mode, RSA SecurID | Have | ❌ | ✅ | ✅ | ❌ | AiTM real-time phishing, physical loss |
| **Low** | TOTP / Soft Token | Okta Verify OTP, Google Authenticator, 1Password TOTP | Have | ❌ | ❌ | ❌ | ❌ | AiTM real-time phishing, seed theft |
| **Restricted** | SMS / Voice | — | Have | ❌ | ❌ | ❌ | ❌ | SIM swapping, SS7 interception, social engineering |
| **Not Permitted** | Security Question | Secret questions, account recovery prompts | Know | ❌ | ❌ | ❌ | ❌ | Guessing, social engineering, data breach exposure |
| **Not Permitted** | Password Hint | — | Know | ❌ | ❌ | ❌ | ❌ | Guessing, social engineering; by design reduces password entropy |

¹ Hardware protection is device-dependent; requires Okta Verify enrollment with Device Trust enabled.  
² The passkey is Have; the vault or sync account protecting it requires Are or Know. The combined assurance depends on how that account is secured.  
³ Biometric activation of the push approval is device and configuration dependent.

> **Note on biometrics:** Biometric prompts (Touch ID, Face ID) are activation mechanisms — they unlock the cryptographic authenticator. They are not authenticators themselves.

For a better understanding of how MFA fits into GitLab, refer to the [Accounts and Passwords](https://handbook.gitlab.com/handbook/security/password-guidelines/) section, which includes pointers for setting up passwords, acquiring FIDO2 tokens, and links to further resources. Refer to the Tools and Tips page for more detailed information regarding [FIDO2/WebAuthn](https://handbook.gitlab.com/handbook/tools-and-tips/#fido2--webauthn) and [other 2FA methods](https://handbook.gitlab.com/handbook/tools-and-tips/#other-2fa-methods).

##### GitLab Password Standards: Application Authentication Requirements

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

- Effective FY23 Q3, all third party applications that house GitLab confidential data are required to [authenticate via Okta inline with GitLab's approach to centralized authentication and authorization](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/#what-is-okta). [Security Notices](https://handbook.gitlab.com/handbook/security/security-assurance/security-risk/third-party-risk-management/#tprm-security-notice-process) will be required in all cases where Okta is not supported.
- Authentication to an application should contain multi-factor authentication (Token, OTP Generator, SSO, YubiKey).
- OIDC, SAML, WS-Federation after logging into an authentication portal is required where technically feasible (e.g. Okta).
- Authentication to an application should support individual users, not groups.

### GitLab Password Standards: Exceptions

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

Exceptions to this standard will be tracked as per the [Information Security Policy Exception Management Process](https://handbook.gitlab.com/handbook/security/controlled-document-procedure/#exceptions).

### GitLab Password Standards: References

Source: https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard/

None

## GitLab Password Guidelines

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

### GitLab Password Guidelines: Passwords at GitLab

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

Passwords are one of the primary mechanisms that protect GitLab information systems and other resources from unauthorized use. GitLab's [password standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard) is based, in part, on the recommendations by [NIST 800-63B](https://pages.nist.gov/800-63-3/sp800-63b.html).
The password standard sets the requirements for constructing secure passwords and ensuring proper password management. GitLab utilizes 1Password for password management.

### GitLab Password Guidelines: 1Password

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

1Password is a password manager that can be used in two different ways - as a standalone application (by purchasing a standalone license) or as a hosted service (by subscribing). GitLab uses 1Password for Business which is a hosted service.

**Important:** Any personal Passwords stored in your GitLab vault will be inaccessible upon separation with GitLab. Please use the complimentary 1Passsword Families membership subscription that comes with your business account to store any personal passwords. This account will stay with you even in the event that you stop working with GitLab.
 For more information on how to redeem your free subscription, please follow the steps outlined in [this article](https://support.1password.com/link-family/).

Ideally you memorize one strong password - hence the name - and let 1Password generate and manage strong, unique passwords
for every site for which you have a login.

GitLab requires all team members to use [Okta](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/) as a primary entry and access point for SaaS and other company applications while utilizing 1Password for password management. GitLab utilizes Okta for SAML/SSO and passwordless authentication for many applications, so the need to store passwords in a password manager will diminish over time.

If you want to use 1Password for your private passwords not related to your work at GitLab, [there are a few options](https://handbook.gitlab.com/handbook/security/corporate/systems/1password/setup/).

Please note our 1Password for Business license agreement [includes the 1Password for Families feature](https://support.1password.com/link-family/), which you can share with up to 5 family members.

For your Okta password and other passwords that you won't store in Okta, use [1Password](https://1password.com/) as your password manager and set a **strong and unique** master password.

- Keep your Master Password a secret. No other team members
  should know it, including admins. If the Master Password is known or
  disclosed to someone else, it should be changed immediately.
- Post a message in Compass app in slack or email it-help@gitlab.com, if you forget your Master Password.
- Consider using a generated Master Password. Most human-created passwords
  are easy to guess. Let 1Password create a strong Master Password. But: you *will*
  need to memorize this Master Password.
- Do not let your password manager store the **master password**. It is okay to
  store the username.
- For more information, review [1Password's Getting Started guide](https://support.1password.com/explore/team-member/)
  and view [this video](https://youtu.be/2cFWk0sBgyM) that guides you through the sign-up process.
- For account administrators, review [1Password's admin guide](https://support.1password.com/explore/teams-admin/).

#### GitLab Password Guidelines: Terminology

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

Following this guide, it will be helpful to understand a few terms we'll be
using throughout.

- **App:** A native 1Password application (macOS, iOS, Windows, Android).
- **Extension:** A web browser extension/plugin that communicates with the
  **App** to provide access to your passwords securely without leaving the
  browser.
- **Vault:** What 1Password calls any grouping of secure data, such as logins or
  secure notes. Sometimes called a "keychain".

#### GitLab Password Guidelines: 1Password guidelines

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

1. If you install the macOS application, install 1Password via this link
[1Password](https://1password.com/downloads/mac)
1. If you have a YubiKey, it can be added as a 2-factor
method to your 1Password account for convenience.
1. When traveling, consider using 1Password in "Travel Mode", see more on that [below](https://handbook.gitlab.com/handbook/security/password-guidelines/#travel-mode).
1. Do not share credentials via email, issue comments, chat etc. This includes
   email addresses to login and API keys. Use 1Password vaults for this and if sharing a one-off password, the built-in "Share" feature.
1. If you do not have access to a vault create an
  [access request issue](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new).
1. Use Watchtower to find passwords that need to be changed. Watchtower tells
users about password breaches and other security problems on the websites they
have saved in 1Password Teams, so users can take action. This is not something
account administrators can review for team members, so it is up to you to enable!
Enable Watchtower by going to your 1Password app and then to **Preferences > Watchtower**.
1. Use the "Security Audit"
functionality of 1Password to meet the [password standard](https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard).
It will report reused passwords, weak passwords, accounts that
are missing 2-factor authorization, and so forth that can then be fixed.
1. Do not copy passwords from inside a 1Password vault to a personal password
vault or other password store. 1Password should be the only password
vault used for teams. Team passwords should not be duplicated or placed in
personal password vaults where they can potentially be exposed to compromise.
1. When asked security questions (what is your favorite pet, etc.) do not answer
truthfully since that is easy to research. Make up an answer and write both the
question and answer in 1Password. Consider using the Password Generator function
in 1Password for this.
1. During offboarding, your 1Password account is deleted, which includes the
**Employee** vault in the GitLab team account. If you want to keep your personal
passwords, please copy/move them to your **Primary** vault which you will have
if you signed up for an [individual account](https://handbook.gitlab.com/handbook/security/password-guidelines/#1password-for-your-private-passwords) before
joining the GitLab Team account.
1. **Deprecated** When documenting the location of shared credentials in the handbook refer to the items with NAME_OF_SITE credentials in VAULT_NAME. For example:
   "for access please see the AOL credentials in the Luddite vault".
   - Deprecation note: This is for existing accounts only. New accounts should
     be created by [creating an issue](https://gitlab.com/gitlab-com/business-ops/change-management/issues/new?issuable_template=change_management_okta)
     to add it to Okta.

#### GitLab Password Guidelines: 1Password for teams

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

1Password for Teams stores all **Vaults** on the 1Password servers and allows
for sharing between multiple people on the same team. Every GitLab team member who needs access to a shared vault should consult their departments for any shared vault information.

Each member of the team has a vault called **Employee** which *only you can see*, and allows you to store personal credentials *within the GitLab team's account*.

To really get the full benefit of 1Password, you'll need to hook our Business
account up to one of the native apps.

##### GitLab Password Guidelines: Adding the GitLab team to a 1Password app

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

This guide will cover setting up the [macOS app](https://1password.com/downloads/mac). It's their lead platform and is
the most up-to-date. These instructions may or may not work for the Windows
version. If you use 1Password 6 without a 1Password.com account, make note of
[this](https://handbook.gitlab.com/handbook/security/corporate/systems/1password/setup/).

1. Download and install the 1Password [macOS app](https://1password.com/downloads/mac).
1. Launch the app.
1. Click "Sign in to your 1Password account" button. If there is no such button
please follow the instructions for [updating 1Password](https://handbook.gitlab.com/handbook/security/corporate/systems/1password/setup/).

Now you'll need the **Emergency Kit** PDF that 1Password told you to save when
you registered your **Business** account. Note: Store the Emergency Kit safely.
Store a copy of the Emergency Kit on a USB flash drive or print a copy and store
it in a vault at home or safe deposit box — somewhere not online or accessible
by anyone other than yourself.

If you saved it as a digital PDF file:

1. Open the PDF file
1. Click **Scan QR Code**
1. Open the PDF file with the scanner by clicking on the camera icon

  

If you printed the PDF:

1. Click **Sign In Manually**
1. For **Team URL** enter **gitlab.1password.com**
1. For **Account Key** enter the Account Key from your Emergency Kit
1. For **Email Address** enter your `@gitlab.com` email
1. For **Master Password** enter the password to your **Teams** account (*not*
   the password you created above when you chose "I'm a new user")

After the Team is added, you should see some notifications about vaults being
added to 1Password. By default you'll have the **Private** vault, but
may have access to others.

##### GitLab Password Guidelines: Shared Vault Etiquette

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

1. In general, 1Password items should be self-documenting. This is especially important for items in team vaults such as those to which a team member gains access once part of the GitLab team or they are granted access via their baseline entitlements issue. Always make sure the `title`, `username`, and `notes` fields are meaningful.
1. Deleting items is fine as they are kept in the "recently deleted" tab indefinitely. It's also fine to leave them in their respective vault but delete the account on the system associated with the item. In the second case, and in order to prevent confusing team members, edit the title (e.g. `[Deleted on 2024-02-14]`) to reflect the purposeful deletion of the account and explain briefly who and why removed it in the notes.

##### GitLab Password Guidelines: Vaults

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

Click the **Vault Selector** in the upper-left corner of the window:

  

GitLab team members have access to a **Employee** vault by default, which is your *hosted, private* vault that is part of the GitLab 1Password for Teams account. Since the Employee vault is part of the
GitLab Business account, it should be thought of as company property (like the
@gitlab.com email account), however the vault *cannot* be viewed by anyone
else on the team, including admins. If you choose to store truly personal
information in the Employee vault, it opens up the possibility that you would
be separated from this information if you offboard. Such truly personal
information is therefore better to store in your **Primary** vault, which is
associated with you instead of with the GitLab Teams account, assuming that you
added an [individual account](https://handbook.gitlab.com/handbook/security/corporate/systems/1password/).

People may request access to other vaults such as shared vaults that their teams/departments have created.

#### GitLab Password Guidelines: Browser extension

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

Go to [Browser extensions](https://1password.com/downloads/mac#browsers) and
install the extension for whatever browser you're using. You *should not* need a
beta version here.

With the extension installed, you should be able to go to a site that you have
credentials stored for in 1Password and log in:

  

If you don't see the site listed in the results window, make sure you're using
the correct vault:

  

#### GitLab Password Guidelines: Saving logins

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

When 1Password detects a login form submission, it may ask if you want to save
the login with a dialog like this:

  

If you do want to save it, make sure the appropriate **Vault** is selected
first.

#### GitLab Password Guidelines: Managing SSH keys

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

Starting with version 8, 1Password can operate as the single source of truth for your SSH keys. This includes generating private keys, storing them securely, filling your public keys in to sites like GitLab.com, and unlocking the keys automatically when performing git operations.

More information is available [in the official documentation](https://developer.1password.com/docs/ssh/).

#### GitLab Password Guidelines: CLI integration

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

During development it is often necessary to use test secrets locally on your development machine.
Even though these secrets have a limited scope of access, it's still best practice to avoid writing them unencrypted to disk.
Manually loading them into environment variables or using them for CLI commands directly also risks them being written to disk as part of your shell history.
For a more secure approach, use 1Password's CLI utility which can help manage local secrets securely.

[1Password CLI integration](https://developer.1password.com/docs/cli/) supports secure
handling of secrets used in command line tools, config files, and scripts executed on your laptop.
To setup the CLI integration, follow the [getting started guide](https://developer.1password.com/docs/cli/get-started/).

It is recommended to store secrets such as [personal access tokens](https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html)
in 1Password. Avoid storing secrets in unencrypted files or using them directly
on the CLI. Many shells write a command history to disk and where the secret is
used literally on the command line this will be written to the command history
unencrypted.

Example for configuring [glab](https://gitlab.com/gitlab-org/cli) with 1Password CLI (requires 1password version 8 or higher):

- Store your access token in 1Password. In the entry for your GitLab account, create a new section `pat`
 and add a field `api`. Insert the value of your PAT into the newly created field `api`.

  

- Store a secret reference to the access token in an `.env` file.

The environment variable name goes before the equals sign, and the path to the secret in 1Password goes after.
You can store multiple variable secret pairs per file when you need to use
secrets together.
The paths can be obtained by viewing the credential in the 1Password GUI, clicking the dropdown menu and selecting "Copy Secret Reference".

```sh
## format is op://vault-name/item-name/[section-name/]field-name
echo "GITLAB_TOKEN=op://Private/GitLab/pat/api" > $HOME/.gitlab-pat.env
```

- Run processes using the secrets

When running processes which need the secrets, run it under the control of 1Password, so it can pass the variables correctly.
To do this, prepend `op run --env-file="<path to your env file>" --` to the command you wish to run, and replace any secrets with the relevant variable

So for example

```shell
glab api version
```

would become:

```shell
op run --env-file=$HOME/.gitlab-pat.env -- glab api version
```

Where the process is interactive or has dynamic output (progress bars, etc) you may need to disable masking to make the display work correctly. You can do this by adding `--no-masking`

Manually adding `op run` every time for common tasks is cumbersome, so check out
the [tools and tips](../tools-and-tips/onepassword-cli.md) section for more user-friendly configurations.

#### GitLab Password Guidelines: Several accounts and unlocking the app

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

If you are planning to use both the GitLab team account and a separate
individual account you should first add your separate individual account to the
app first (Preferences > Accounts). By doing this you will be able to unlock
the 1Password app using the Master Password of the individual account.

If you were using 1Password before joining GitLab, and you receive a prompt
titled **Migrate To Account**, choose **I'll move later**. There is no harm in
doing this, and it is easy to move items between vaults.

#### GitLab Password Guidelines: 1Password for your private passwords

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

You are encouraged to use 1Password for your private passwords, not related to
your work at GitLab.
This makes it less likely for a security breach to occur. You can purchase a
standalone license or start an individual subscription, or take advantage of the
[complimentary 1Password for Families feature](https://support.1password.com/link-family/),
which you can share with up to 5 family members.

#### GitLab Password Guidelines: Two factor authentication and time-based one time passwords

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

As stated in the [GitLab Password Standards](https://handbook.gitlab.com/handbook/security/policies_and_standards/password-standard), the usage of 2FA is mandatory for all GitLab team members. **Users without 2FA enabled that are stale for over 30 days will be blocked/suspended until resolved. This improves the security posture for both the user and GitLab.** If any systems provide an option to use SMS text as a second factor, this is highly discouraged. Phone company security can be easily subverted by attackers allowing them to take over a phone account.

Okta is configured such that it only supports the use of WebAuthn. 1Password TOTP should only be used when WebAuthn is unavailable.

A FIDO2/WebAuthn hardware token can be used as a secure and convenient 2-factor authentication method for Okta, Google Workspace, GitLab instances, and many other sites. If you do not have one, you may request one via the [Yubibot](https://internal.gitlab.com/handbook/it/it-self-service/it-guides/yubikey/). GitLab's standard is Yubico's YubiKey. For more information on FIDO2/WebAuthn, visit the [Tools and Tips page](https://handbook.gitlab.com/handbook/tools-and-tips/#fido2webauthn-devices).

If shared access to a single account is required by multiple team members, for example, a social media account, an Okta [new application setup Issue](https://gitlab.com/gitlab-com/business-technology/change-management/issues/new?issuable_template=change_management_okta&_gl=1*hvl1g4*_ga*ODQwNzAxNjM0LjE2NjYwNDc2Njc.*_ga_ENFH3X7M5Y*MTY4Njk0MTkzOC43MDIuMS4xNjg2OTQyMTc4LjAuMC4w) should be created. The credentials will be stored and shared via Okta.

If you find an existing shared account in 1Password, [create an Issue](https://gitlab.com/gitlab-com/business-technology/change-management/issues/new?issuable_template=change_management_okta) to get it migrated to Okta.

1Password provides an alternative solution that does not
require using your smartphone: 1Password Time-based One Time Passwords
(TOTP). 2FA codes are displayed directly in the 1Password app running on your
laptop (Note: this can not be set up via 1Password browser extension or 1Password web app).

To enable TOTP for a saved account:

1. Open 1Password app
1. Go to the item for which you want to set up TOTP
1. Click **Edit** in the bottom right corner
1. Add a new field by clicking on the field type dropdown (it offers a "Text field" by default)
1. Select **One-Time Password**

  

1. Click QR code icon that appeared

  

1. Scan QR code using the transparent window
1. Click **Save**
1. 2FA code should be displayed now

Please refer to demo video [1password TOTP setup](https://support.1password.com/one-time-passwords/)

Please refer to the [1Password blog](https://blog.1password.com/totp-for-1password-users/) for more information on how TOTP works.

If scanning the QR code using the "transparent window" with the 1Password Mac
app fails on a recent macOS, please consider using the 1Password iOS app instead.
This mechanism works the same way, and supports Touch ID to login.

If unsure which mechanism to use, we require using WebAuthn (when possible) as a TOTP for 2FA.

Follow this [guideline](https://gizmodo.com/how-to-easily-switch-your-two-factor-security-to-a-new-1821808681) when getting a new mobile device, if you are using Google Authenticator as a TOTP mechanism.

There may be cases where TOTP might be used with a non-GitLab account. If you have any questions and need to speak with the Security Team, you can contact [Security](_index.md#-contacting-the-team)

#### GitLab Password Guidelines: Passkeys

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

1Password has implemented a feature supporting for Passkeys, which are the credentials used in FIDO2/WebAuthn on sites such as [Okta](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/okta/). This feature can allow passwordless sign in to sites that require username and password. Passkeys can also serve as a type of MFA. Passkeys store a public key in the app and a private key within the 1Password vault.

Setting up Passkey is simple. Open a login page or select the sign in button on the website or app. You'll typically see a prompt to complete an authentication step, usually with Biometrics, or YubiKey. You may see something like the image below.

  

At that point, the key pairing is created and 1Password will use this method of sign in going forward. Note, not all sites are supported at this time. If you're curious about setting this up on a site you use, you can always open 1Password, select that login tab, and see if the "Passkey Available" notification is showing.

  

You may need to follow different steps with the specific sites in order to complete Passkey setup, follow the prompts of the site and 1Password and you'll be set for logging in with a Passkey via 1Password.

##### GitLab Password Guidelines: Example usage

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

This is an example of how Robert,
one of our developers, uses 1Password:

> Once you fully commit to using 1Password to manage all of your security
> information, it really does make life easier.
>
> I memorize one strong password and let the app generate
> everything else. Every site I use has a unique password that I can't
> compromise because I don't even know it, and a hacked site can't compromise
> it because the password is never re-used on another site.
>
> I store my shipping and credit card info in 1Password and use the browser
> extension to quickly fill out shipping and billing information on shopping
> sites.
>
> I store my passport data, along with a digital scan, in 1Password; driver's
> license info and scan; insurance info; software license keys; any important
> information that needs to be secure but still easily accessible when I need it,
> from anywhere. I sync my personal vault to my personal iCloud so it's
> available on my phone, tablet, laptop, and desktop.
>
> Even my 1Password for Teams account information is stored in my personal
> **Primary** vault, with the Emergency Kit PDF as a secure attachment.
> I have no idea what the password is. I've never actually typed it. And that's
> the idea:

  
    
  

#### GitLab Password Guidelines: Traveling with 1Password

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

When traveling with a device that has access to the GitLab 1Password vaults, be
sure to [enable Travel Mode](https://support.1password.com/travel-mode/) in 1Password. Travel Mode removes copies of any
1Password vaults that are not tagged as "safe for travel" from your mobile devices.
None of the GitLab shared vaults are marked as safe for travel so you will need
to either create a dedicated travel vault or mark your Private vault as safe for
travel.

Once you have enabled Travel Mode open 1Password on each device you will be taking
with you so that it can sync with 1Password.com and remove any vaults that cannot
be used while traveling.

For more information on Travel Mode and how it works, see the [AgileBits blog](https://blog.1password.com/introducing-travel-mode-protect-your-data-when-crossing-borders/).

#### GitLab Password Guidelines: Securing Docker Registry User Credentials

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

Docker can store user credentials in an [external credential store](https://docs.docker.com/reference/cli/docker/login/#credential-stores) as a more secure alternative to storing credentials in the Docker configuration file.

##### GitLab Password Guidelines: Using `osxkeychain` (macOS)

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

To configure Docker to use `osxkeychain` for secure credential storage, follow these steps:

1. Install the `docker-credential-osxkeychain` helper via Homebrew:

    ```sh
    brew install docker-credential-helper
    ```

1. Configure `~/.docker/config.json` to [use `osxkeychain` as your Docker credstore](https://docs.docker.com/reference/cli/docker/login/#credential-stores):

    ```json
    {
        "credsStore": "osxkeychain"
    }
    ```

1. Log in using `docker login registry.gitlab.com`, and enter your email and password (PAT) when prompted.
1. Validate that the credentials were not saved as base64-encoded text in `~/.docker/config.json`.

##### GitLab Password Guidelines: Using `pass` (Linux)

Source: https://handbook.gitlab.com/handbook/security/password-guidelines/

**Prerequisites**

1. [Create a GPG key](https://docs.gitlab.com/ee/user/project/repository/signed_commits/gpg.html#create-a-gpg-key)
1. [Install `pass`](https://www.passwordstore.org/#download)

To configure Docker to use `pass` for secure credential storage, follow these steps:

1. Download the latest `docker-credential-pass` binary from [the releases page](https://github.com/docker/docker-credential-helpers/releases).
1. Make the `docker-credential-pass` binary executable with `chmod +x docker-credential-pass`.
1. Move the `docker-credential-pass` binary to your `$PATH` (e.g., `sudo mv docker-credential-pass-v0.8.0.linux-amd64 /usr/local/bin/docker-credential-pass`).
1. Obtain and copy the GPG key ID that `pass` will use for encryption via `gpg --list-secret-keys --keyid-format LONG`.
1. Initialize `pass` with `pass init <gpg-key-id>`.
1. Configure `~/.docker/config.json` to [use `pass` as a credstore](https://docs.docker.com/reference/cli/docker/login/#credential-stores):

    ```json
    {
        "credsStore": "pass"
    }
    ```

1. Log in using `docker login registry.gitlab.com`, and enter your email and password (a valid [token](https://docs.gitlab.com/ee/user/packages/container_registry/authenticate_with_container_registry.html)) when prompted.
1. Validate that the credentials were not saved as base64-encoded text in `~/.docker/config.json`.

# Onboarding and offboarding

## GitLab Onboarding

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

Onboarding is [incredibly important](https://handbook.gitlab.com/handbook/company/culture/all-remote/onboarding/) at GitLab. We don't expect you to hit the ground running from day one.

We highly recommend taking at least two full weeks for onboarding and only in week three starting with team specific onboarding and training. Please feel free to participate in your team's work in your first two weeks, but don't feel like you have to contribute heavily.

All onboarding steps are in the [onboarding issue template](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/onboarding.md) which is owned by the People Operations team. The onboarding process for the new team member is self-driven and self-learning, whilst also remaining as [asynchronous](https://handbook.gitlab.com/handbook/communication/), where possible, settling into the remote life at GitLab.

At GitLab we take great pride in using our own product, that is why all onboarding tasks are completed in a GitLab issue. First of all, what is an issue? You can learn more about what an issue is [here](https://docs.gitlab.com/ee/user/project/issues/).

The People Operations Specialist assigned to the team members specific onboarding will [open](https://internal.gitlab.com/handbook/people-group/people-operations/people-operations/onboarding_process/#onboarding-issue-creation) the onboarding issue at least 4 days prior to the hire date.

Each onboarding issue has a main section that contains tasks relevant to all GitLab team-members and a due date of 30 days. Below the main section are department and role-specific tasks. Some roles and departments have tasks that link to a supplemental issue template or an additional onboarding page.  Reach out to your [onboarding buddy](https://handbook.gitlab.com/handbook/people-group/general-onboarding/onboarding-buddies) or other GitLab team members if you need help understanding or completing any of your tasks.

Through onboarding issues, you should gain access to our team member [baseline entitlements](https://handbook.gitlab.com/handbook/security#baseline-role-based-entitlements-access-runbooks--issue-templates). On Day 2 of onboarding an [Access Request](https://handbook.gitlab.com/handbook/people-group/) will be generated, if a template has been created for the role. Access requests are owned by the IT team. If you have any access requests related questions, please reach out to `#it-help` in Slack.

In certain instances, the People Operations team may not be able to assist with onboardings due to a national holiday or Family and Friends Day. These specific dates are documented in the People Operations team [availability](https://internal.gitlab.com/handbook/people-group/people-operations/people-operations/people_operations_team/#people-operations-availability).

### GitLab Onboarding: TaNewKi Welcome Call

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

The People Operations team hosts a **pre-onboarding call** known as the Ta-New-Ki call (a play on "tanuki", the Japanese raccoon dog that inspired our [logo](https://design.gitlab.com/brand-logo/logomark/)). The purpose of this call, which is hosted in Zoom, is to give soon to onboard team members the chance to meet / socialise and to provide an opportunity to ask any lingering questions **ahead** of their start date. Internally we refer to this as an AMA (Ask Me Anything) call.

Hiring managers and current team members (such as onboarding buddies), are more than welcome to join the call.

This call occurs every two weeks on Thursday at three times to account for timezones.

- 04:00/16:00 **PM** PT
- 12:00/00:00 **AM** PT
- 08:30 **AM** PT

- For current team members: To add the invite to your calendar, review the GitLab Team Meeting Calendar.
- For future team members: You will receive an email with the future dates.

**Please note that this call will take a place a week or two before your actual start date.**

#### GitLab Onboarding: Agenda

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

General Topics Covered

- Review the onboarding process on Day 1
- Encourage team members to take their time
- Self Driven and self service
- Questions from the new team members

#### GitLab Onboarding: Sending out the TaNEWki Call Invite

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

- Invites are sent by the People Operations Specialist in the respective rotation. This email should be sent out at least one week before the call.
    1. Open the Ta"NEW"ki Folder located People Experience/Ops Shared Drive>People Experience>Ta"NEW"ki Call
    1. Update the google form to include the next two TaNEWki call dates (AMER/APAC, APAC/EMEA and EMEA/AMER times)
    1. Use this [email template](https://gitlab.com/gitlab-com/people-group/General/-/blob/master/.gitlab/email_templates/tanewki_welcome_call.md)
    1. Add the new team members emails to the BCC line and CC the People Operations team.
    1. The People Operations team can check who will be attending the call by looking at the Google response sheet.
    1. Once new hires have completed the form an auto-response (via Document Studio) will reply with the zoom link and the date selected.

### GitLab Onboarding: Slack Channel Support for New Team Members

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

By default, all new team members are added to the below Slack channels from day 1 to ensure that they are able to ask any questions or for assistance in the correct channels upfront:

- `#team-member-updates` (go say hi and introduce yourself, celebrate anniversaries and promos, say farewell)
- `#diversity_inclusion_and_belonging` (connect with other team members to find out more about what we do in Diversity, Inclusion and Belonging)
- `Compass` (any IT related support needed, such as issues with laptop, 1Password, Okta, MDM enrollment, etc)
- `#questions` (anything that the Handbook can't help with)
- `#donut-be-strangers` (need some help setting up a coffee chat)
- `#thanks` (want to acknowledge and thank someone at GitLab, this is the channel)
- `#whats-happening-at-gitlab` (all important updates/reminders/notifications related to GitLab)

### GitLab Onboarding: Managers of New Team Members

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

An issue is created for new team members at least 4 business days prior to their start date. The Manager and a People Operations Team member will be assigned to this issue. **Managers and People Operations** all have tasks that need to be completed **prior to the start date** to ensure a smooth and successful onboarding process. For questions or help with any of these tasks feel free to reach out in the issue or by creating a request via Compass.

#### GitLab Onboarding: Compliance

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

The Senior People Operations Specialist completes a monthly audit of all open onboarding issues to ensure that the new team member, manager and People Operations team tasks are completed. More importantly, there are certain tasks which need to be completed in line with our company compliance (security, payroll, etc).

If any tasks are still outstanding, the People Operations Specialist will ping the relevant members on the issue requesting action on the items or checking whether the issue can be closed.

*It remains the responsibility of the People Operations Specialist to close the issue and remain compliant.*

The employment bot will automatically close any onboarding issues still open after 60 days.

#### GitLab Onboarding: Completing Onboarding Issue

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

First of all, what is an issue? You can learn more about what an issue is [here](https://docs.gitlab.com/ee/user/project/issues/).

To ensure a successful completion of the onboarding issue, it is important that all tasks are checked off, whether the task is applicable to the onboarding team member or not. Checking the box indicates one of the following:

- I have completed this task
- I have checked and this task is not applicable to me

#### GitLab Onboarding: Onboarding Issue Template Links

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

These templates are used by the People Operations team to onboard new team members.

- [All GitLab team-members](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/onboarding.md)
- [Intern](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/onboarding_intern_engineering.md)

##### GitLab Onboarding: Role Specific Templates

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

All onboarding related employment templates (country and role based) can be found in the [public repository](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/tree/main/.gitlab/issue_templates/onboarding_tasks)

#### GitLab Onboarding: Supplemental onboarding issue templates

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

- [Interviewing training issue](https://gitlab.com/gitlab-com/people-group/Training/blob/master/.gitlab/issue_templates/interview_training.md)
- [Analytics group onboarding issue](https://gitlab.com/gitlab-org/monitor/onboarding/blob/master/.gitlab/issue_templates/Monitor_Onboarding.md)
- [Becoming a GitLab manager issue](https://gitlab.com/gitlab-com/people-group/Training/-/blob/master/.gitlab/issue_templates/becoming-a-gitlab-manager.md)
- [Production engineering onboarding issue](https://gitlab.com/gitlab-com/gl-infra/infrastructure/blob/master/.gitlab/issue_templates/onboarding_template.md)
- [Security products technical onboarding issue](https://gitlab.com/gitlab-org/secure/onboarding/blob/master/.gitlab/issue_templates/Technical_Onboarding.md)
- [Support engineer onboarding issue](https://gitlab.com/gitlab-com/support/support-training/blob/main/.gitlab/issue_templates/New%20Support%20Team%20Member%20Start%20Here.md)

#### GitLab Onboarding: Temporary Service Provider (Contractor/Consultant) Onboarding

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

The People team is not involved in the process for hiring, onboarding, or offboarding temporary service providers. You can work with the Procurement team on these onboardings and review the [temporary service provider internal handbook page](https://internal.gitlab.com/handbook/it/end-user-services/access-request/temporary-service-providers/) for templates and other helpful information.

#### GitLab Onboarding: Additional onboarding pages

Source: https://handbook.gitlab.com/handbook/people-group/general-onboarding/

- [Developer onboarding](https://handbook.gitlab.com/handbook/engineering/workflow/developer-onboarding/)
- [GitLab onboarding buddies](https://handbook.gitlab.com/handbook/people-group/general-onboarding/onboarding-buddies)
- [Merge Request buddies](https://handbook.gitlab.com/handbook/people-group/general-onboarding/mr-buddies)
- [Onboarding Processes](https://internal.gitlab.com/handbook/people-group/people-operations/people-operations/onboarding_process/)
- [Developer Experience Onboarding](https://handbook.gitlab.com/handbook/engineering/infrastructure-platforms/developer-experience/onboarding/)
- [Sales team onboarding](https://handbook.gitlab.com/handbook/sales/onboarding/)
- [Support team onboarding](https://handbook.gitlab.com/handbook/support/training)
- [SRE Onboarding](https://handbook.gitlab.com/handbook/engineering/infrastructure-platforms/production-engineering/networking-and-incident-management/sre-onboarding/)
- [UX Researcher onboarding](https://handbook.gitlab.com/handbook/upstream-studios/experience-research/)

## GitLab Offboarding

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

### GitLab Offboarding: Offboarding Overview

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

The offboarding process is facilitated by the People Operations team who collaborates throughout the process with various other stakeholders such as Team Member Relations, IT Operations and Payroll.

If you have any questions around the offboarding process, please be sure to review the [Offboarding FAQs](https://handbook.gitlab.com/handbook/people-group/offboarding/faq) handbook page.

**Note:** Departing team members will receive a comprehensive email prior to their final date of employment with information such as the impact on benefits coverage, final pay, arranging for a laptop wipe and stock administration.

#### GitLab Offboarding: Offboarding Support

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

For system access questions and [laptop wipes](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/gitlab-laptop-offboarding/) related to offboarding, send an email to `gitlab-laptop-recovery@gitlab.com`.

For payroll questions or outstanding expense claims, please reach out to either `uspayroll@gitlab.com` or `nonuspayroll@gitlab.com`.

For any other offboarding questions from active team members please reach out to People Operations via [Compass](https://app.serval.com/new-request) or send an email to `people_operations@gitlab.com` if your access has already been terminated.

**Note:** If a termination date changes, please reach out to People Operations via Compass. The team will update Workday.  The notice is used as supporting documentation of the change and is saved in the team members Workday record.

### GitLab Offboarding: Voluntary Terminations

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

#### GitLab Offboarding: Prior to Resignation

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **Team Member:** Please reach out to your Direct Manager prior to submitting your resignation particularly to discuss the handover process and the [communication plan](https://handbook.gitlab.com/handbook/people-group/offboarding/#communicating-departures) regarding your departure.
1. **Team Member:** Review the documented [notice period](https://handbook.gitlab.com/handbook/people-group/contracts-probation-periods/#probation-period) for your location if applicable and factor in the notice period when submitting your resignation through Workday.
1. **Team Member:** Compile your Letter of Resignation for uploading into Workday.  If you are employed through a PEO or Third-Party Employer, send a copy of your resignation letter to the PEO contact as well.

#### GitLab Offboarding: Resignation

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **Team Member:** Following the guidelines in the 'How to Submit a Resignation' [Job Aid](https://docs.google.com/document/d/1AVHHBKd6dtyn0DOl4_UydbdEhectLpH5aMh17r9Sg_4/edit) submit your resignation directly in Workday accessible through Okta.
1. **Team Member:** After your resignation is submitted in Workday, your manager will receive a request to complete your offboarding in Workday. Once your termination is complete, you can anticipate receiving your offboarding packet with information regarding your final pay, continued benefit offerings, and additional offboarding information such as returning your devices.
1. **Team Member:** You should review the [Offboarding FAQ](https://handbook.gitlab.com/handbook/people-group/offboarding/faq) handbook page to address any questions you may have. If you have a question that is not on that page, please reach out to the People Operations Team using [Compass](https://app.serval.com/new-request). **Note: You will not see your offboarding issue prior to your departure as this is an issue used to deprovision access and is created once you are done working.**

##### GitLab Offboarding: ***Country Specific Requirements for Resignation***

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

##### GitLab Offboarding: Belgium

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

In addition to submitting their resignation directly in Workday (following the guidelines in the 'How to Submit a Resignation' [e-Learning](https://drive.google.com/file/d/1CWEfVPFLRLtcFQh81mYAuXtYKvf3hKW0/view?usp=sharing) or [Job Aid](https://docs.google.com/document/d/1AVHHBKd6dtyn0DOl4_UydbdEhectLpH5aMh17r9Sg_4/edit)) and complying with any contractual requirements, Team Members resigning in Belgium should also email a copy of their resignation letter to legal-employment@gitlab.com.

###### GitLab Offboarding: France

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

In addition to submitting their resignation directly in Workday (following the guidelines in the 'How to Submit a Resignation' [e-Learning](https://drive.google.com/file/d/1CWEfVPFLRLtcFQh81mYAuXtYKvf3hKW0/view?usp=sharing) or [Job Aid](https://docs.google.com/document/d/1AVHHBKd6dtyn0DOl4_UydbdEhectLpH5aMh17r9Sg_4/edit)) and complying with any contractual requirements, Team Members resigning in France should also email a copy of their resignation letter to legal-employment@gitlab.com.

###### GitLab Offboarding: Germany

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

In addition to submitting their resignation directly in Workday (following the guidelines in the 'How to Submit a Resignation' [e-Learning](https://drive.google.com/file/d/1CWEfVPFLRLtcFQh81mYAuXtYKvf3hKW0/view?usp=sharing) or [Job Aid](https://docs.google.com/document/d/1AVHHBKd6dtyn0DOl4_UydbdEhectLpH5aMh17r9Sg_4/edit)), Team Members resigning in Germany are required to provide a wet-ink signed resignation letter to the [GmbH address](https://handbook.gitlab.com/handbook/entity/gmbh-germany/#scope) and should liase with the People Operations team during offboarding to ensure it's properly provided.

###### GitLab Offboarding: Japan

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Team Members located in Japan who are resigning need to complete [this resignation form](https://docs.google.com/spreadsheets/d/1ScccG7B48ClXw4L7BWcFmeT1v-CgpNvS/edit?usp=sharing&ouid=114499652844396120212&rtpof=true&sd=true) and send it to payroll via [Compass](https://app.serval.com/new-request) by the 10th of the month in order to process this with the local provider/partner for correct taxations. Please download or make a copy of the document in order to complete.

###### GitLab Offboarding: Singapore

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Team Members located in Singapore who are resigning and are **not** Singapore citizens need to complete a Letter of Undertaking [document](https://docs.google.com/document/d/1l4Iq6atvXzq6Gt_DdiWfv3DwvshTOoEYZv8baMq_HKo/edit?usp=sharing) and send it to payroll via [Compass](https://app.serval.com/new-request) in order to process this with the local provider/partner. Please download or make a copy of the document in order to complete.

###### GitLab Offboarding: UAE

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Team members the the PEO/EOR on UAE work visa's who resign, completes their contract, or changes jobs, their visa must be cancelled by the company regardless of whether they leave the UAE. Team member's with dependents must first either cancel dependent visas (if dependents are leaving the UAE) or place them on hold (if dependents are staying) - this is managed by the team member as the dependent visa sponsor. The PEO/EOR company handles the mandatory work visa cancellation process through MOHRE (for labor card) and GDRFA (for residence visa), which takes 1-3 working days. Team members have 30 days after cancellation to leave the UAE or obtain a new visa. Failure to cancel properly may result in re-entry bans, overstaying fines, and complications with final payroll and health insurance processing.

#### GitLab Offboarding: Termination

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **Manager:** If your team member completes a resignation in Workday, you will receive a prompt in your Workday inbox to terminate the team member by following the steps documented in the following [job aid](https://docs.google.com/document/d/1Fr1G1i1kssfADgDf3D6LbZHR8RZmWKZYDNV8AfduZ1c/edit). If a resignation was not submitted, you should initiate the termination by going to the departing team member's Workday Profile and selecting `Actions` followed by `Job Change` and finally `Terminate Employee`.
   - **Note**: Submitting the termination in Workday does not immediately terminate access. The offboarding issue, which is opened on the team members last day worked, initiates the deprovisioning process for terminated team members.
1. **Manager:** You will be prompted to indicate whether the termination is regrettable or non-regrettable:
    - Regrettable: The team member's departure has a negative impact on the company, its customers, its projects or the team. The team member was a consistent performer both in terms of results and behaviours, specifically upholding the GitLab values.
    - Non-Regrettable: The team member has been not meeting expectations due to performance, conduct, culture or values misalignment and coaching has begun. The start of the coaching period - whether informal or formal, is indicated by the manager reaching out to either team member relations and/or their aligned People Business Partner.
1. **Manager:** Once the details about the team members departure have been finalized schedule time with the team member to plan the [departure announcement](https://handbook.gitlab.com/handbook/people-group/offboarding/#communicating-departures). Please reach out to your PBP if you need additional guidance.
1. **People Business Partner:** You will receive a prompt in your Workday inbox to review the termination details submitted by the Manager and to close the position in Workday. If you are aligned with the details including the final date of employment click `Approve`.  In the instance that you feel further discussion is required a sync with the Manager and/or Team Member should be arranged and the termination can be sent back for further review.
1. **People Ops:** Once the transaction has been fully approved the team will receive a notification of the termination within the Workday Inbox.

#### GitLab Offboarding: Offboarding

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **People Ops:** On the Last Day of Work as indicated in the Workday Termination Report at the [pre-determined time](https://handbook.gitlab.com/handbook/people-group/offboarding/offboarding_standards/#notice-of-offboarding) the Offboarding Parent and Child Cases will be created in Compass. All system owners will receive an email notifying them of the Child Case creation that team member access can be revoked.
1. **Deprovisioners (Systems):** You will receive a Child Case in Compass to indicate that the team members access has been offboarded and you will need to remove them from your applications.
    - Access to SOX Systems must be attended to with urgency
    - All tasks should be completed within the 5 day SLA
    - Action the task in the Child Case, and then close the case once completed signaling the completion of the access removal.
    - Your Child Case will close automatically in 5 days.

### GitLab Offboarding: Involuntary Terminations

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

**Note:** Involuntary terminations are **only** facilitated by Team Member Relations (TMR) who will initiate the process in Workday.
Involuntary offboarding of any team member is never easy. We've created guidelines and information to make this process as humane as we can. Beyond the points outlined below, make sure to refer to our guidelines on [underperformance](https://handbook.gitlab.com/handbook/leadership/underperformance/).

#### GitLab Offboarding: Involuntary Process

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

The manager and the team member should have walked through the guidelines on [underperformance](https://handbook.gitlab.com/handbook/leadership/underperformance/) before reaching this point.

1. **Manager**: Reach out to the their TMR specialist for assistance.
    - TMR will ask about what the performance issues have been, how they have been attempted to be addressed, and review all manager/team member documentation.
    - Once the review has been completed and the decision has been made to offboard the team member, the manager should review the best timing for the involuntary offboarding call and termination date. We recommend to avoid scheduling a involuntary offboarding call while a team member is scheduled for any sensitive customer meetings or is on-call, per guidance below under Last working day.
    - TMR will enter and approve the offboarding in Workday. Once entered, the relevant offboarding stakeholders will receive an alert via Workday reports or a Workday notification.
    - TMR will work with IT in a separate Slack channel.
1. **TMR**: TMR will create a private Slack channel that will include the PBP, Manager, and Leader of the organization to review the offboarding and agreed upon offboarding date.
1. **TMR**: If applicable, TMR will prepare the severance agreement in preparation for the call between the TMR specialist, Manager, and team member. Additional guidelines for the preparation of this agreement can be found below in the [Separation and Release of Claims Agreements](https://handbook.gitlab.com/handbook/people-group/offboarding/#separation-agreement) section. To determine whether or not a severance agreement is applicable, please refer to the `Severance Eligibility` guidelines accessible by PBPs, and Team Member Relations Specialist.
1. **Manager**: Once the date and time is confirmed, the manager will schedule time with the team member and send the TMR specialist a *private and separate calendar invite* with the Zoom details for the meeting with the team member to share the news of the offboarding.
1. **Payroll**: If the team member is employed by a PEO/entity with statutory leave requirements, review if any time off needs to be paid on the last paycheck by looking in Workday in the `Time Off` section.
1. **Payroll**: If the team member has a contract with a co-employer, the payroll lead will forward an email to the contact at the co-employer with the information surrounding the departing team members statutory leave etc.
1. **TMR/Manager**: Discuss best mode of communicating the bad news to the team member. This discussion can happen via a private chat-channel, but it is best to be done via video.
1. **TMR/Manager**: Decide who will handle which part of the conversation, and if desired, practice it.
    - If needed the TMR will provide the manager with a script for the offboarding meeting.
1. **TMR/Manager**: If the team member who is being terminated is a people manager, a *communication plan for the team* regarding the departure should be in place before the offboarding proceeds. The communication plan should include: identification of an interim leader, (ideally) a scheduled meeting with the interim leader for the direct reports, a scheduled team call to announce the current manager's departure and the interim leadership, and finally an announcement in appropriate team channels to share with the wider team.
   - Important:
      - Informing the team and answering questions should be the top priority.
      - Departure announcements should not be made in the `#team-member-updates` Slack channel, opt for channels specific to your team or department
      - In most cases, a team call can occur the same day of the offboarding. 
1. **TMR/Manager**: Decide what offboarding actions need to be taken *before* the call (e.g. revoke admin permissions), or *during* the call (e.g. revoke Slack and Gmail access), and which ones can wait until later. You can reference the [offboarding issue template](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/offboarding.md) for the full list of actions. This conversation should take place in the private Slack channel with PBP, Manager and Leader.
1. **TMR**: If the team member is a risk to the production environment, the TMR should privately reach out to the `Infrastructure Managers` to determine who will be available to assist with the offboarding. Once an infrastructure team member has been identified, they should be added to the private calendar invite sent to People Operations, Security, and Payroll to hold the time for the team member offboarding. Once the offboarding conversation starts the TMR will privately Slack the infrastructure contact the name of the team member to start the offboarding process.

#### GitLab Offboarding: Facilitating the Call

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **Manager**: Deliver the bad news up-front, do not beat around the bush and prolong the inevitable pain for everyone involved. The Manager will make it clear that the decision is final, but will also explain what led to this decision and will point to the process that was followed to reach this decision. A sample leading sentence can be *"Thanks for joining the call, [team member name]. Unfortunately, the reason I wanted to speak with you is because we have decided that we have to let you go and end your employment / contract with GitLab because of xyz."*
1. **Manager**: Hand the call over to the TMR to continue.
1. **TMR**: The TMR will also make it clear that the decision is final, but also will genuinely listen to the team member's side of the story since there may be useful lessons in what they say for the rest of the team e.g. regarding hiring and vetting practices.
1. **TMR**: Make sure to communicate the [practical points](https://handbook.gitlab.com/handbook/people-group/offboarding/#offboarding-points) from the offboarding memo outlined below.
1. **TMR**: Once the conversation is complete, the TMR will stage the involuntary offboarding email document along with the severance document in DocuSign for review and signatures.

##### GitLab Offboarding: Critical Points During Offboarding Call

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

###### GitLab Offboarding: All Team Members

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **Final Pay:** "Your final check (or invoice period) is for the pay period of X and includes X days of pay".
1. **Company Property:** "Please return all property as explained in the handbook, also please delete GitLab's email connection from your phone".
1. **Business Expenses:** "Please create your final expense report to Navan Expense (for employees), OR, please file any outstanding expenses with your final invoice (for contractors), so these can be reimbursed to you in a timely manner".
1. **Confidentiality and Non-Disclosure:** "We know you are a professional, please keep in mind the agreement you signed when you were hired".
1. **Personal Particulars:** If you would like GitLab to share your personal email with the rest of the company, please send an email to People Ops or a farewell message that can be forwarded on your behalf.

###### GitLab Offboarding: US Team Members

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **COBRA:** "Your benefits will cease on last day of the month you are eligible for Consolidated Omnibus Budget Reconciliation Act ("COBRA"), the carrier (Lumity) has been notified and the carrier will send out the paperwork to your home address on file".
1. **PPACA:** "You may also be eligible under the Patient Protection and Affordable Care Act ("PPACA") for subsidized health care options via the marketplace.
If you are interested it is important that you sign up with the market place well before the 15th of the month to have coverage for the following month".
1. **HIPAA:** " Under the Health Insurance Portability and Accountability Act of 1996 (HIPAA), if you need a certificate of credible coverage please download it from your current carrier's online portal or request it from People Ops".
1. **Unemployment Insurance:** "It is up to your state's labor agency (in CA: EDD) to decide if you are eligible for unemployment insurance".
1. **Keep GitLab Informed:** "If you move I want to be sure your W-2 gets to you at the end of the year.
You may also contact X at GitLab (provide phone number and email address) with any other questions that you may have" (consider inviting them to contact you at anytime for any reason).

#### GitLab Offboarding: Initiating an Involuntary Termination in Workday

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **TMR:** Terminate the team member in the system by following the steps documented in the following [job aid](https://docs.google.com/document/d/1nMokz03AiUQtb0XV5zpD9CjaQKcX5Lu8p5ASZy3cJVA/edit?tab=t.0) (Workday Profile by selecting `Actions` followed by `Job Change` and finally `Terminate Employee`).
1. **TMR:** You will be prompted to indicate whether the termination is regrettable or non-regrettable and whether the team member would be eligible for re-hire in future or not i.e. with review unless specifically relating to [conduct](https://ir.gitlab.com/governance/governance-documents/default.aspx) or [job abandonment](https://handbook.gitlab.com/handbook/people-policies/#job-abandonment) in which case they would not be eligible.
1. **TMR:** Once you have submitted the termination details, you will be prompted to complete a Questionnaire confirming that the Manager or PBP have communicated termination to the business AND confirming that access has been shut off with IT.

1. **People Business Partner:** You will receive the termination transaction to review, approve, and then enter a comment to confirm termination is ready for the offboarding process to begin. **If PBP does not want the offboarding process to initiate they should NOT approve the termination until they’re ready.**
1. **People Ops:** will review all comment(s) and questionnaire to confirm the offboarding process is ready to begin. If needed, the Peopel Operations team member should reach out to the PBP to confirm the process can be initiated. This will complete the process of the involuntary termination.

#### GitLab Offboarding: Last Working Day

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

After the involuntary offboarding call has taken place and the last working day has been determined, team members will have no access to GitLab systems and may not be required to do any work on GitLab's behalf.

If they are on "Garden Leave" they will still be active on payroll through the termination date. When determining the timing of the involuntary offboarding call and termination date it is important to consider any effect this might have on ongoing tasks and responsibilities of the team member. No expenses may be incurred while on garden leave unless necessary to the performance of GitLab duties and approved by the team member's manager or as subject to local law.

As a manager, in collaboration with the Team Member Relations Specialist (TMR) and/or the People Business Partner (PBP), we recommend to avoid scheduling the involuntary offboarding call while a team member is scheduled for any sensitive customer meetings or is [on-call](https://handbook.gitlab.com/handbook/engineering/on-call/). If this is unavoidable, the manager is responsible for ensuring a transition/remediation plan.

[People Engineering automations](https://gitlab.com/gitlab-com/people-group/peopleops-eng/employment-automation) will generate the offboarding issue at the end of the team member's last working day, as per notification from the Team Member Relations Specialist (TMR) and the People Business Partner (PBP). Once the `Last Working Day` or Garden leave expires the team member will be officially offboarded from GitLab.  Prior to the offboarding issue and the overall process for the term listed below.

##### GitLab Offboarding: Last Working Day for US Team Members

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **TMR**: TMR will have a legal/CPO review of the planned offboarding.
1. **TMR**: TMR will inform payroll, compensation and benefits, security and the stock administration of the date the team member will have access suspended and the official offboarding date prior to the opening of the offboarding issue.
1. **TMR**: TMR will work with People Operations team to ensure the offboarding issue has the correct dates and that all stakeholders in Payroll, Compensation and Benefits (Total Rewards), Security and Stock Administration have been communicated to and understand the offboarding details.

#### GitLab Offboarding: Sample Offboarding Memo

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

If appropriate (to be determined by conversation with the manager, the Group Executive, and People Ops), use the following [offboarding memo](https://docs.google.com/document/d/11Uk8p4VJrLnDD5IAtbTwswPUUEnmeEOazS1kJMhOu70/edit?usp=sharing), which is provided here as an openly viewable Google Doc, but of course needs to be personalized and tailored to each individual's situation.
As written, it is applicable to US-based employees only.

#### GitLab Offboarding: Separation and Release of Claims Agreements

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Separation and Release of Claims Agreements ***do not*** apply for all offboardings. To review in which cases they do/do not apply, please reference the `Severance Eligibility` document accessible by Team Member Relations team and PBPs. In the case that a severance agreement is applicable, the steps below should be followed:

#### GitLab Offboarding: Severance Process for US-based Team Members

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. **TMR**: The TMR Partner/Specialist assigned to the particular offboarding case at hand should select the appropriate severance template. Options include: Non-California over 40, California over 40, Non-California under 40, California under 40.
1. **TMR**: The TMR Partner/Specialist should make a copy of the template and save it in the `Copies of Individual Severance Agreements` folder.
1. **TMR**: The TMR Partner/Specialist should fill out the document.
1. **TMR**: The TMR Partner/Specialist will ping the stock team in the stock option section of the document.
1. **TMR**: The TMR Partner/Specialist will share with the PBP and Legal for final review/approval.
1. **TMR**: The TMR Partner/Specialist will stage the document in DocuSign for signatures. Please note that depending on the template used, team members have a limited amount of time to sign the Separation and Release of Claims Agreement.
    - When staging the document for signatures, please note:
        - Remember to send the document to the team member's *personal* email address
        - Select the `assign signature order` option in DocuSign to ensure the team member signs the document first
        - All US (Inc.) severance agreements should be signed by Karen Iacobucci, VP, People Operations & Technology. If Karen is unavailable then Robert Allen, CPO will be responsible for signing.
        - US (Federal LLC.) severance agreements need to be signed by an appropriate team member within the Federal Entity.
1. **TMR**: When the signed document is received, the TMR should upload it to the team member's Workday Profile in the documents tab.
1. **TMR**: As a final step, the TMR specialist will email the appropriate `uspayroll@gitlab` or `nonuspayroll@gitlab` and total rewards that the final severance agreement has been uploaded to the team members Workday Profile in the documents tab.

*Important Notes:*

- Separation pay is not paid until the ex-team member signs the document and the revocation period has passed.
- We treat team members equally and therefore do not take tenure into consideration when determining separation pay unless legally required. We know that other companies sometimes gives higher separation pay to longer tenure. We think that a short tenure can be harder to explain to a next employer and with a shorter tenure you might have less stock option upside, maybe you have not even reached your vesting cliff.
- Make sure you understand the rules for over 40.
- You must use language in your exit meeting that is in no way forceful of the ex-team member to sign the agreement. Use phrasing such as "if you choose to sign"; "you have a right to have legal council review this document before you sign", etc.

#### GitLab Offboarding: Team Member Leave during an Investigation

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

For team members who will be placed on leave during an investigation please follow the process below:

1. **TMR**: Communicates with Legal, Aligned PBP regarding the decision to place a team member on leave and disable accounts during an investigation.
1. **TMR**: TMR will request IT support for disabling a team members accounts.
1. **TMR**: TMR schedules a call with the team member and manager to inform them of the decision to place the team member on leave while an investigation occurs.
1. **TMR**: TMR informs the manager and PBP when the conversation is completed and accounts are disabled. During this period managers will not have access to the team members accounts.
1. **TMR**: TMR notifies IT that an Out Of Office message needs to be set on the account and include the message that the team member is OOO and please reach out to their manager.
1. **TMR**: TMR send the team member to their personal email the "Team member Suspension letter" via DocuSign. The TMR will upload this document to the team members Workday Profile in documents tab.
1. **TMR**: TMR once the investigation is completed the TMR will inform the aligned PBP and manager of the final decision. If the team member is to be returned to work the TMR will reach out and schedule time to meet with the team member.
1. **TMR**: If the team member is returning to work the TMR will notify IT that the team member will be returning from leave and the date that accounts should be enabled.

#### GitLab Offboarding: Offboarding Compliance

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

The People Operations member in the relevant rotation will complete a weekly audit of all offboarding issues opened within that specific week and check that all People Operations tasks have been completed and that the label `peopleops::done` has been added.

All offboarding tasks by all Departments need to be completed within 5 days of the offboarding date. For systems that are more critical and time sensitive, these will be completed within the first 24 hours (example 1Password, Slack) by the relevant Departments. Information about application & system deprovisioners can be found on the [Tech Stack Applications handbook page](https://handbook.gitlab.com/handbook/business-technology/tech-stack-applications/).

To ensure a successful completion of the offboarding issue, it is important that all tasks are checked off, whether the system/tool is applicable to the offboarding team member or not. Checking the box indicates one of the following:

- I have revoked team member access to this particular system/tool
- I have checked and this team member was not given access to this particular the system/tool.

### GitLab Offboarding: GitLab Alumni Program

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

All voluntary exits are eligible to be added to the Slack channel `#gitlab-alumni`, unless otherwise noted. Involuntary exits are not eligible for the alumni channel, unless otherwise noted by Team Member Relations.
The offboarding details provided by the termination transaction in Workday is how eligibility is determined and later shared with IT.

The purpose of this channel is to network and socialize with team members.

Joining the channel is voluntary and subject to GitLab's [Code of Conduct](https://about.gitlab.com/community/contribute/code-of-conduct/).

GitLab, the company, monitors the channel and can remove people from it at their sole discretion.
The GitLab [Code of Business Conduct and Ethics](https://ir.gitlab.com/governance/governance-documents/default.aspx) is enforced in the channel.

### GitLab Offboarding: Communicating Departures

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Our goals in communicating offboardings is transparency, and to provide an opportunity for team members to say goodbye. We understand that different individuals are comfortable with different levels of communication and that each offboarding situation has different situations and nuances. For this reason and out of respect for individuals, we have a couple of key guiding principles for communicating offboarding:

#### GitLab Offboarding: Voluntary Terminations

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. We ask that all voluntary offboardings are announced in the appropriate team channels for stakeholder transparency and awareness. 
1. Team members and managers have the discretion to determine who shares the news of the team member's offboarding (I.E. team member or manager). Regardless of who shares, it is required that team members review offboarding messaging with their managers prior to sharing.

Depending on the team members' role, timing of communication may vary (e.g. direct team, key stakeholders, etc.), and managers have discretion to determine who should be informed most immediately. The typical order followed for communicating departures is:

#### GitLab Offboarding: 1. Inform Direct Team

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

The "direct team" is typically the team member's peers within their immediate team (I.E. reporting to the same manager and/or in the same functional group, etc.) and is typically a relatively small group of people.

In most cases, team members communicate their departures to their direct team, though messaging should be cross-checked with their manager for consistency.

#### GitLab Offboarding: 2. Inform Key Stakeholders

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Key stakeholder communication can be done through 1:1 notifications, and/or by posting the update in team-specific channels for general awareness. Key stakeholders are individuals that departing team members work very closely with (typically in their day-to-day work) that will feel the impact of the team member's departure in their work. Managers of key stakeholders should also be looped into communication to ensure awareness.

It is essential that key stakeholders are looped in to offboardings to:

1. Communicate go forward plans
1. Ensure business continuity and transparency

Departures should be communicated with stakeholders as soon as possible, with a maximum timeframe of 2 business days after the team member's departure.

Where possible and appropriate, we also encourage managers to work with departing team members to align on transitions plans to transition as much of the departing team members' work as possible before their departure.

In most cases, managers communicate team member departures to key stakeholders.

#### GitLab Offboarding: 3. Announce In Appropriate Team Channels

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

As explained briefly in the [offboarding issue](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/offboarding.md), GitLab is not always able to provide full context on why people are leaving when they do.

However as mentioned in the procedures, for [voluntary offboarding](https://handbook.gitlab.com/handbook/people-group/offboarding#voluntary-offboarding), the team member can work with their manager on messaging to share a message about their departure with their team and other key stakeholders.

Once the news has been shared with the team member's team and other stakeholders, and messaging is agreed upon between the departing team members and their manager, it is posted in relevant team channels.

Managers and team members can optionally leverage this template as a guide on how to communicate a team member's upcoming departure:

```text
I want to share that [team member's name] ([group] [role]) will be leaving GitLab, and [his/her/their] last day is (date of their last day). (Context to add about the team member's time at GitLab - examples: their favorite contribution to the handbook or they can use the update to express gratitude towards teams and individuals that have made their experience at GitLab positive.) I would like to take this opportunity to thank (team member's name) for their contributions and wish them all the best for the future. If you have questions about tasks or projects that need to be picked up, please let me know. If you have concerns, please bring them up with your manager. To keep in touch with (team member's name) he/she/they can be reached at (contact info - e.g. LinkedIn, email, etc.)
```

There will be situations in which team members prefer to share their offboarding message, and situations in which managers prefer to do so. Either is ok, **so long as team member and manager have reviewed the messaging together prior to posting**.

#### GitLab Offboarding: Involuntary Terminations

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Transparency is one of our values. In the case of offboarding, we opt to share the departure only with peers and direct reports as needed.  
If someone is let go involuntarily, this generally cannot be shared since it affects the individual's privacy and job performance is intentionally kept [between an individual and their manager](https://handbook.gitlab.com/handbook/communication/confidentiality-levels/#not-public).

Please discuss any concerns you have about another employee's offboarding with your manager or your People Business Partner.

#### GitLab Offboarding: 1. Inform The Department/Stakeholders

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

Managers should consider posting the message in their departmental channels as a way to inform the wider Department of the departing team member.

#### GitLab Offboarding: What Do We Share?

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

```text
I want to share that [team member's name] ([group] [role]) will be leaving GitLab, and [his/her/their] last day is (date of their last day). I would like to take this opportunity to thank (team member's name) for their contributions and wish them all the best for the future. If you have questions about tasks or projects that need to be picked up, please let me know. If you have questions or concerns, please bring them up with your manager. 
```

In some instances there will be no further clarification on why a team member has departed, if there are concerns you can address those with your manager.
Different levels of transparency will exist based on maintaining respectful treatment for all departures. Having team members leave may be a learning opportunity for some, but should not be a point of gossip for anyone. Managers will need to balance the opportunity for learning with the expectation of privacy and consult their People Business Partner should they have questions.

### GitLab Offboarding: Turnover Data

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

GitLab's [turnover data](https://10az.online.tableau.com/#/site/gitlab/workbooks/2024177?:origin=card_share_link) is only viewable internally.

### GitLab Offboarding: Managing the Offboarding Tasks

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

#### GitLab Offboarding: Offboarding Issue

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

To track all tool deprovisioning, please open an offboarding issue following the [offboarding standards](https://handbook.gitlab.com/handbook/people-group/offboarding/offboarding_standards/).

#### GitLab Offboarding: Returning Property to GitLab

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

As part of offboarding, any GitLab property valued above 1,000 USD needs to be returned to GitLab.

For laptops, please check and refer to the [Laptop Buyback Policy](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-offboarding-returns/#laptop-buybacks) which states that team members *may*, at GitLab's discretion, have the option to keep or buy back their existing laptops either when it gets refreshed for a new one, or when the team member is offboarding.  However, the option to purchase or keep a laptop at no cost may be voided where the team member is involved in cases of investigation, misconduct, termination for cause of any violation of [GitLab's Code of Business Conduct & Ethics](https://ir.gitlab.com/governance/governance-documents/default.aspx), or other legal or security related inquiries.

To return your laptop to GitLab, please contact `gitlab-laptop-recovery@gitlab.com` immediately upon offboarding.

#### GitLab Offboarding: Navan Expense

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

This section of the Accounting Department.

To remove someone from Navan Expense Log in to [Navan Expense](https://app.navan.com/app/liquid/) and go to "Settings" in the left sidebar.
Select the right policy based upon the entity that employs the team member. Select "People" in the left menu.
Select the individual's name and click "Remove".
If the person has a Corporate Credit Card assigned to them, please notify Accounts Payable before un-assigning it.

#### GitLab Offboarding: Retrospective for Managers

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

For involuntary offboardings it is optional to do a retrospective on the hiring, onboarding and coaching/communication of the departing team member. As a manager, you can use [this template](https://docs.google.com/document/d/1AWth5o_sagDTwQ92FJr7WDHPNezEg6-BgRY6Tafejgo/edit?usp=sharing) for a retrospective. Please share the filled out template with your manager as well as the [People Business Partner](https://handbook.gitlab.com/handbook/people-group#people-business-partner-alignment-to-division) for your group.

Within the Engineering division this is a **required process** because it causes hiring managers to reflect on what led to the ultimate decision of parting ways with the team member, and how that might be prevented during future hiring processes.

##### GitLab Offboarding: Evaluation Framework

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

1. How could this outcome have been avoided?
1. Were there early signs that were missed?
1. In retrospect, what questions should have been asked to bring awareness and ownership to performance issues e.g. *"How would you compare yourself relative to your peers"*? - people are surprisingly honest here.

### GitLab Offboarding: Unemployment Claims

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

#### GitLab Offboarding: Unemployment Claims in the US

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

In the United States, Unemployment Insurance provides benefits to GitLab team members who have lost their jobs through no fault of their own. The purpose is to provide temporary financial assistance to employees who meet certain requirements.

Unemployment insurance is administered at a state level and in compliance with Federal Law. Each state establishes its own eligibility criteria and regulations surrounding Unemployment Insurance with respect to the amount allocated, duration and eligibility for Unemployment Insurance.

Eligibility criteria include meeting the state specified requirements in terms of both earnings and time worked during the base period. In some instances the state may require additional supporting information particularly more extensive wage related details surrounding a claim.

Unemployment Insurance is funded through employer contributions and most states will have State Unemployment Taxes that apply however many employers typically pay the State Unemployment Taxes too.

#### GitLab Offboarding: Reporting a False Unemployment Claim

Source: https://handbook.gitlab.com/handbook/people-group/offboarding/

If you are a full-time team member and you are contacted by your state's Unemployment Commission to discuss your request for Unemployment Benefits, you may be a victim of Unemployment Claim Fraud.

Before giving out any information to the caller, please confirm that you are speaking with an agency employee. If you confirm with your state's Unemployment Commission that there is a fraudulent claim, please report it via [Compass](https://app.serval.com/new-request) to the People Operations team.

Additionally here is a link to the [U.S Department of Labor Contact Particulars](https://www.dol.gov/agencies/eta/unemployment-insurance-payment-accuracy/UIFraudReporting) to report Unemployment Insurance Fraud.

## CorpSec Onboarding Services

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

The Corporate Security Helpdesk provides day-to-day support and handles the provisioning of accounts, hardware, and software for new team members (aka employees), temporary service providers (aka contractors), and any external collaborators (aka customers, partners, and vendors).

If you need any help with onboarding that isn't answered in the handbook or you're overwhelmed, simply ask in the Compass app in Slack (type "Compass" in the top search bar to find it) or it-help@gitlab.com.

### CorpSec Onboarding Services: Related Services

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

- [External Collaborators](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/external-collaborators) (Customers, Partners, Vendors)
- Team Members (Employees)
  - [Access Requests](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/ar-services)
  - [Career Mobility (Role Changes)](https://handbook.gitlab.com/handbook/security/corporate/services/role-changes)
  - [Laptops](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management)
  - [Offboarding](https://handbook.gitlab.com/handbook/security/corporate/services/offboarding)
- Temporary Service Providers (Contractors)
  - [Contractors (Temporary Service Providers)](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/temporary-users)
  - [Laptops](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/laptop-management/)

### CorpSec Onboarding Services: Overview

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

At GitLab, we use the term **onboarding** to refer to the first few weeks after a team member was hired and enabling you to be productive. The onboarding processes are cross-functionally managed with Corporate Security, [People Operations](https://handbook.gitlab.com/handbook/people-group/general-onboarding/), and [Security Assurance](https://handbook.gitlab.com/handbook/security/security-assurance/).

We also enable our customers, partners, and vendors that are external to GitLab to collaborate with internal teams on GitLab.com, Google, Slack, etc. Please see the [external collaborators](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/external-collaborators) handbook page for access requests related to users without a `@gitlab.com` email address.

### CorpSec Onboarding Services: Contractors

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

At GitLab, we use the term **team member** instead of **employee**, except in documentation (like this page) when trying to relate to what you already may be familiar with. See the [People Group Employment Solutions](https://handbook.gitlab.com/handbook/people-group/employment-solutions/#team-member-types-at-gitlab) page to learn more about the different types of team members, including **contractors**.

The fundamental difference between a **team member contractor** and **temporary service provider contractor** is:

- **Team Member Contractors:** You were hired by a GitLab recruiter and signed an employment agreement, even if you are employed by a Professional Employer Organization (PEO) based on the country that you live in.
- **Temporary Service Provider Contractors:** You are employed by a managed service provider or an agency to work on a specific program or project at GitLab for a specified period of time (usually up to 1 year).

Corporate Security also supports the onboarding of both types of contractors, however we have separate processes for [temporary service provider contractors](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/temporary-users).

### CorpSec Onboarding Services: Guides

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

#### CorpSec Onboarding Services: Contractor (Temporary Service Provider) Guides

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

#### CorpSec Onboarding Services: Manager Guides

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

- Access Requests
  - Adding Team Member to Groups and Systems
  - Create an AR for Team Member (Single System)
  - Create an Onboarding AR for Missing Baseline Entitlement
- Approvals
  - Approving an Access Request
- Baseline and Role Entitlements
  - Create a Baseline Template
  - Deprecate a Baseline Template
  - Missing Baseline Entitlement for New Team Member
  - Rename a Baseline Template
  - Update a Baseline Template
- Group Memberships
  - GitLab Groups
  - Google Workspace Groups
  - Slack Groups
- Offboarding
- Role Changes (Career Mobility)
- Provisioning

#### CorpSec Onboarding Services: Team Member Guides

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

- Access Requests
  - New request for a single system
  - New temporary service provider onboarding
  - New team member onboarding (for new team member)
  - Escalate the priority of an access request
  - Find an existing access request
- Baseline Entitlements
  - Create a role-based entitlement

### CorpSec Onboarding Services: Issue Trackers

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

- [Access Request Issue Tracker (Team Members)](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues)
- [Access Request Issue Tracker (Temporary Service Providers)](https://gitlab.com/gitlab-com/temporary-service-providers/lifecycle/-/issues)
- [Offboarding Checklist Issue Tracker](https://gitlab.com/gitlab-com/team-member-epics/employment/-/issues/?sort=created_date&state=opened&label_name%5B%5D=offboarding&first_page_size=20)

### CorpSec Onboarding Services: Policies and Processes

Source: https://handbook.gitlab.com/handbook/security/corporate/services/onboarding/

- [Access Management Policy](https://handbook.gitlab.com/handbook/security/security-and-technology-policies/access-management-policy/)
- [Baseline Entitlements](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/baseline-entitlements/)

## CorpSec Offboarding Services

Source: https://handbook.gitlab.com/handbook/security/corporate/services/offboarding/

This is a placeholder page. Please see the links below for any child pages that exist.

# Expenses

## Spending Company Money

Source: https://handbook.gitlab.com/handbook/finance/spending-company-money/

**All team members and contractors must protect our Company assets, such as equipment, supplies, cash, and information. Treat Company assets with the same care you would if they were your own. No team member or contractor may commit theft, fraud or embezzlement, or misuse Company property.**

### Spending Company Money: Guidelines

Source: https://handbook.gitlab.com/handbook/finance/spending-company-money/

1. As a public company, GitLab has an obligation to act in the best interests of the corporation and its shareholders. This obligation is shared by all team members and is the basis of our global travel and expense policy as a public company; team members must be thoughtful in spending the Company's money.
1. Spending Company money includes travel and expenses.
1. You may privately use GitLab property, a MacBook for example, to check your private e-mails or watch a movie as long as it does not violate the law, harm GitLab, or interfere with Intellectual Property. More details can be found in the [Internal Acceptable Use Policy](https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy).
1. File your expense report in a timely manner, as expense claims over 90 days from purchase date will not be reimbursed unless approved by your Manager.  The sooner it is submitted, the sooner you will get reimbursement.
1. If team members knowingly submit expenses for reimbursement for personal purchases that are not covered in the expense policy, this is a violation of our [Code of Business Conduct & Ethics](https://s204.q4cdn.com/984476563/files/doc_downloads/govdoc/GitLab-Code-of-Business-Conduct-Ethics-2024-06-25.pdf).

### Spending Company Money: Policy Links and Resources

Source: https://handbook.gitlab.com/handbook/finance/spending-company-money/

This table captures all of the links for different policies that are documented around using Company money. This includes information of when to use our expense tool Navan, when to use a virtual credit card and when to get a PO from Zip.

| Policy Name | Owner | Description |
| --------------- | ----- | ----- |
| [Global Travel and Expense Policy](https://handbook.gitlab.com/handbook/finance/expenses/) | CFO | Policy and procedures by which reimbursable expenses are reimbursed |
| [Procurement Process (PO)](https://handbook.gitlab.com/handbook/finance/procurement/) | VP Finance | Process to engage the procurement team |
| [Spending Company Money](https://handbook.gitlab.com/handbook/finance/spending-company-money/) | CFO | Our policy on spending Company money; Links to resources |
| [GitLab Internal Acceptable Use Policy](https://handbook.gitlab.com/handbook/people-group/acceptable-use-policy) | CPO, CLO | Requirements related to the use of GitLab computing resources and data assets by GitLab team members |
| [Growth and Development Benefit](https://handbook.gitlab.com/handbook/people-group/learning-and-development/growth-and-development/) | CPO | Access external resources to develop their career |
| [Navan Physical Card Policy](https://handbook.gitlab.com/handbook/finance/accounts-payable/corp-credit-cards/) | CFO | Guidelines for acceptable use of physical corporate cards |
| [GitLab Related Party Transactions](https://handbook.gitlab.com/handbook/legal/gitlab-related-party-transactions-policy/) | CLO | Related Party Transactions Policy |

### Spending Company Money: Ways to spend company money

Source: https://handbook.gitlab.com/handbook/finance/spending-company-money/

1. Individual expenses that meet the expense policy on your personal credit card: Please see our [Global Travel and Expense Policy](https://handbook.gitlab.com/handbook/finance/expenses/) to see what we will reimburse and how to get reimbursement.
1. Individual expenses using a virtual card: Please see our [Global Travel and Expense Policy](https://handbook.gitlab.com/handbook/finance/expenses/).
1. Individual expenses using a Navan physical card. Please see our [Navan Physical Card Policy](https://handbook.gitlab.com/handbook/finance/accounts-payable/corp-credit-cards/).
1. Company expenses using a Coupa virtual card: [Coupa Virtual Card](https://handbook.gitlab.com/handbook/business-technology/enterprise-applications/guides/coupa-virtual-cards/).
1. Company expenses using a purchase order: Please see our [Procurement Process (PO)](https://handbook.gitlab.com/handbook/finance/procurement/).

## Global Travel and Expense Policy

Source: https://handbook.gitlab.com/handbook/finance/expenses/

Inline with GitLab's regulatory obligations, changes to [controlled documents](https://handbook.gitlab.com/handbook/security/controlled-document-procedure/) must be approved or merged by a code owner. All contributions are welcome and encouraged.

### Global Travel and Expense Policy: 1. POLICY

Source: https://handbook.gitlab.com/handbook/finance/expenses/

GitLab's Global Travel & Expense Policy is meant to provide guidance to all Team Members to ensure that we act in the best interest of our Company at all times. The purpose of this policy is to:

- Provide guidance around allowable reimbursable expenses.
- Ensure the best utilization of our Team Member's time.
- Drive transparency across all business travel related spend.
- Help Team Members understand that a centralized travel program results in improved safety, visibility, support and savings.
- Prevent violations of applicable anti-bribery and corruption laws.

### Global Travel and Expense Policy: 2. Responsibilities

Source: https://handbook.gitlab.com/handbook/finance/expenses/

**Team Members**:

- As a public company, GitLab has an obligation to act in the best interests of the corporation and its shareholders. This obligation is shared by all Team Members and is the basis of our global travel and expense policy as a public company; Team Members must be thoughtful in spending the company's money.
- Use best judgment to ensure that all travel is business critical and all expenses are deemed "ordinary and necessary". Team Members should consider conducting meetings via audio or video conferencing when appropriate.
- Read, understand and adhere to GitLab's Global Travel & Expense policy.
- Team Members are also expected to inform their direct manager of all business trip plans prior to booking to ensure that the proposed trip is within their departmental budget. Team Members must receive Manager approval for any proposed business critical trips.
- Submit all expenses timely. All Team Members should submit expenses by the end of the fiscal quarter in which the expense was incurred. GitLab's fiscal quarter end dates are January 31, April 30, July 31, October 31.
- Follow-up with your manager or the AP team if they haven't approved your expense report.

**Managers and/or Budget Owners**:

- Ensure that Team members' expenses are in compliance with GitLab's Global Travel & Expense policy.
- We ask that managers set pre-trip awareness expectations within their teams to ensure that trips are business critical and budgeted for.
- Please work with your respective Finance Partner to know your specific team's budget and amount spent to date.
- Managers are expected to review their team's expenses in their entirety every month, and must flag any concerns immediately to the Accounts Payable team. Potential violations of GitLab's [Gifts & Entertainment Policy](https://handbook.gitlab.com/handbook/legal/policies/gifts-contributions/#gifts-and-entertainment-policy) should also be flagged to the Legal department, as necessary.  
- Managers will be held accountable for any unreported abuse by their Team Members.
- AP will flag Managers if further information is required for their direct reports.
- Please see the attached [Manager Policy](https://docs.google.com/document/d/1HQF-_fDIkjsmq-ExsFQwwTW-x8rocGKSDRZVdMYQudA/edit) for more details.

**Accounting**:

- Maintain and communicate the Global Travel & Expense Policy out to the Company on a regular cadence as updates occur.
- Ensure that expense reports are in compliance with the  Global Travel & Expense Policy.
- Provide clear and timely feedback to Team Members and managers regarding missing information, general questions, or "out of policy" issues, and escalate potential violations of the gifts and entertainment expense rules to the Legal department in a manner consistent with GitLab's [Whistleblower Policy](https://drive.google.com/drive/folders/1kB3k5FRnR3OUBP0Eyo3SxxyPKeiRFfUk).
- Review and process all expense reports that require AP Admin review, within 7 working days from the date submitted.

**Finance**:

- Maintain departmental budgets for Travel and Entertainment and Offsites.
- Work with respective Business Partners to provide specific team budgets and amounts spent to date.

### Global Travel and Expense Policy: 3. General Guidelines

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Team members should submit receipts for every business expense. For Non-US Team Members, receipts are required for all expenses. US Team Members are required to only submit receipts for any expenses over $50 USD.  Receipts must contain vendor name, date of purchase, listing of what was purchased, and contains a full breakout of the subtotal and tax amounts. Snapshot from phone/computer screen of Applications, Card/Bank Statements are not an acceptable form of receipt.
- Team Members are not allowed to expense items on behalf of their managers.
- Expenses for gifts and entertainment must be incurred and reimbursed in accordance with GitLab's [Gifts & Entertainment Policy](https://handbook.gitlab.com/handbook/legal/policies/gifts-contributions/#gifts-and-entertainment-policy) and [Antibribery Policy](https://handbook.gitlab.com/handbook/legal/anti-corruption-policy/).
- Expense claims for a single item up to $5,000 can be expensed via Navan. >$5,000 needs to go through the procurement process in Zip.
- Expense claims over 90 days from purchase date will not be reimbursed unless approved by the Manager.
- Navan Description box: Expense items must have a description filled out. This box is showing as optional but we require this to be filled in. This helps to correctly record the transaction and assist any reporting purposes downstream.
  - When filling in the description box , we ask for you to enter details of the expense so anyone looking at the line on a report can tell immediately (without the need of looking at the receipt) what the expense relates to and why it is claimed.
  - Please fill in the description box with details like : Items Purchased/Claimed, Period service relates to, Trip Details this claim relates to, Reason for trip, Clients Name, etc. If left blank, the expense will be bounced back to the team member to complete this portion.
- The maximum monthly limit to be reimbursed is $10K USD (or local currency equivalent). Once this limit has been reached, all expense items will need to be approved by the A/P team in Navan.  This limit may be increased for Team Members whose positions require more spend (eg. Field Marketing), but the increase request needs to be submitted via an issue for approval by the VP or higher in the Accounting Organization. Due to the nature of their roles, E-Group members have a maximum monthly limit to be reimbursed of $20K USD before additional approvals are required.
- Expenditures related to client entertainment or marketing must be necessary, prudent, and job-related.
- Expenses that span longer than a month must be submitted on a monthly basis (eg. Although you paid for a year upfront for the internet, you must divide the total by 12 months and submit the cost monthly).
- Personal credits and gift cards: GitLab will reimburse only the actual out-of-pocket amount paid by the employee. If personal credits, gift cards, rewards points, or other discounts are applied to a business purchase, reimbursement will be limited to the net amount charged to the employee's personal payment method.
Example: An employee purchases a $100 monitor and applies a $50 gift card. GitLab will reimburse $50 (the amount actually paid), not the pre-discount price of $100.
- Expense items must clearly state if the spend includes amounts for clients / non-Team Members. Tax requirements in certain countries require us to account for client spending differently.
- Anything submitted outside of these guidelines will be flagged as Out of Policy.
- All work-related expenses (internet, co-working space, other monthly subscription, etc.) are not reimbursable while on Leave of any kind.
- For PEO's, as you are aware with Navan, the system will automatically reimburse in the currency of the GitLab organization you are employed. To ensure you are reimbursed in the currency in which your PEO needs to be invoiced please submit your expenses in the payment currency you will be invoicing the PEO in. i.e. if you invoice your PEO in USD, then convert the expense into USD prior to submitting the expense report in Navan. This will then allow you to know the exact amount to invoice the PEO every month. If this is not doable then we will convert the currency using the FX rates from Netsuite on the day this expense is transferred to payroll for payment to the PEO. To find out the actual amount submitted in Navan, we can provide you a list of the expenses submitted for each month.  Please request this monthly by submitting a [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/) ticket so we can provide you the needed information.
- As with any third-party, it is best practice to limit the amount of personal data shared. The inclusion of personal data on your receipts is not required to submit an expense, so feel free to redact personal data for increased privacy. However, this is not a required step. For those that choose not to redact personal data from your expense receipts, the privacy and security controls in place at Navan were evaluated and they are designed to adequately protect your information.

#### Global Travel and Expense Policy: 3.1 Out of Policy Transactions

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Expenses flagged as "Out of Policy" in Navan may mean that the expense requires additional review due to requiring certain attachments (e.g., an approved issue) and approvals. Upon review, if more clarification is needed for a certain expense, the AP team will contact the team member via Navan to ask for justification of the transaction before approving or rejecting the expense.
- Any exception to the policy is granted or denied at the discretion of the AP Admins. If the Admins determine that additional input is required, they will escalate the request to the team member's manager to make a final decision. Exception approvals can be granted within the Navan tool or via a Compass ticket.
- There will be occasions where if you have claimed an item and it needs to be reimbursed back to GitLab, you will need to follow the repayment process in Navan for submission of the funds.
- If you have any questions regarding a rejected expense due to being out of policy, submit a request under the `Expenses -> General Expenses` tile  [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/), ensuring that you tag your Manager , and adding any other additional documentation so this can be reviewed.

#### Global Travel and Expense Policy: 3.2 Trip Purpose Guidance

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- When booking travel in Navan, it's important to select the proper trip purpose type from the "Trip Purpose" dropdown menu. Selecting the correct trip type is essential for accurate data reporting.
- The options for trip purpose include:
  - Company meeting - any travel for internal meetings or events (that are not listed separately) with no customers present
  - Customer visit - any travel for meetings or events where GitLab customers and prospects are in attendance including conferences, roadshows, field events, and customer meetings
  - Partner visit - any travel for meetings or events where GitLab partners are in attendance
  - Specific events - these will be visible in the trip purpose dropdown, ex: `FY25 GTM Onsite`

#### Global Travel and Expense Policy: 3.3 Other

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Out of Policy Transactions for all E-Group Members needs to be approved by the Senior Director, Assistant Controller or higher in the Accounting Organization.
- Any exceptions to the policy must be documented via an issue or an email with proper approvals from their manager and Finance team.

### Global Travel and Expense Policy: 4. PROCEDURES

Source: https://handbook.gitlab.com/handbook/finance/expenses/

**Payment method**

- GitLab's default payment method in Navan is a central company card.
- Payment varies based on travel transaction type - air, hotel, car or rail (where applicable).
- Airfare: All airfare is charged immediately at the time of booking to the card on file. GitLab's central card is the default payment method in the system and will always be available.

**Following expenses are categorized for reimbursement purposes with specific policy definition attached to it. The limits below are in USD, please use local currency equivalents when considering other currencies.**

#### Global Travel and Expense Policy: 4.1 TRAVEL RELATED EXPENSES

Source: https://handbook.gitlab.com/handbook/finance/expenses/

##### Global Travel and Expense Policy: Airfare

Source: https://handbook.gitlab.com/handbook/finance/expenses/

All business related flights need to be booked through Navan, and will be paid by GitLab travel card. For each flight search, Navan determines the price in real time. Also to note that while it is sometimes possible to find a cheaper flight outside of Navan, we get overall better rates in the aggregate with the buying power of the whole company. Even if a flight is cheaper outside of Navan, please book in Navan. Also submit a request under the `Expenses -> Travel Related Expenses` page of [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/) with screenshots of Navan's rate and the other airlines rate so the Expense team can address with Navan.

##### Global Travel and Expense Policy: Advance Purchase

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Team Members should make air reservations as early as possible, in order to take advantage of discounted fares. Travelers will ideally book:
  - Domestic: At least 14 days in advance
  - International: At least 21 days in advance

The airfare policy in Navan is set up as a "Dynamic Policy" which calculates a fair market price for every search based on travel dates and destinations. Any purchases that are over 20% of the Dynamic Policy will be flagged for further review by your manager. Also note that anything booked outside of Navan will flag as "Out of Policy", and will need to be reviewed by your manager and the AP team.

##### Global Travel and Expense Policy: Class of Service

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- One class of upgrade is permitted with Manager approval for team members over 6'5"/2m in height.

##### Global Travel and Expense Policy: Domestic Flights

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- **Flights over 5 hours of consecutive flight time** - For domestic flights with a duration greater than 5 hours of consecutive flight time (each segment must be 5+ hours), team members are authorized to book the next class up from standard economy as long as it is below business class.

##### Global Travel and Expense Policy: International Flights

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- **Flights greater than 5 hours of consecutive flight time** - For international flights with a duration greater than 5 hours of consecutive flight time (each segment must be 5+ hours), team members are authorized to book the next class up from standard economy as long as it is below business class.
- **Flights exceeding 8 hours of consecutive flight time** - For those who travel frequently, defined as 3 or more trips per quarter internationally on flights of 8 hrs+ continuous flight time (minimum 6 flight segments with 8+ hours per segment), business class is permitted when traveling for any of the following reasons:
  - Meeting with customers
  - Speaking engagement
  - Representing GitLab at a conference

##### Global Travel and Expense Policy: Frequent Flyer Programs

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Participation in frequent flyer programs must not influence airfare selection if it results in an out-of-policy option.
- Team Members may use personal frequent flyer miles or points for upgrades on business travel, however, Team Members will not be reimbursed for any respective charges.

##### Global Travel and Expense Policy: Cancellations, Unused Tickets and Exchanges

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Team Members are responsible for canceling trips that they will no longer be able to attend.
- Flight cancellations typically result in flight credit/unused tickets that can be used going forward.
- Unused tickets must be used for future business travel whenever possible. If the Team Member knows they won't be able to use the ticket, please submit a request under the `Expenses -> Travel Related Expenses` page of [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/).
- Team Members may not personally benefit from any unused airline tickets.
- Please reach out to Navan Support if you need to change a flight.

##### Global Travel and Expense Policy: Common Out-of-policy Airfare Flags in Navan

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- The system automatically flags the following as out-of-policy:
  - Flight price selected is more expensive than the cheapest option + our buffer
  - Out-of-policy air class is selected
  - Flights booked less than 14 days in advance
- If the flight selected triggers any of these criteria, an email will automatically be sent to your manager for approval. Please provide sufficient reasoning to make approval easier and faster.
- After 24 hours without any manual action (approved/denied) the booking will automatically be accepted.

**Expense Type / Navan Policy Category:** Airfare

#### Global Travel and Expense Policy: Car Rental

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Rental Cars are reimbursable and should be booked through Navan, up to the intermediate car class, with a 7 day booking lead time.
- Please note that anything booked outside of Navan will flag as "Out of Policy", and will need to be reviewed by your manager and the AP team.
- Navan Confirmation should be attached to the claim along with the Car Rental Receipt.
- Team Members can claim gas expenses but not mileage, when renting a car.
- Fuel at $300 limit per day.

##### Global Travel and Expense Policy: Additional Car Rental Guidelines

Source: https://handbook.gitlab.com/handbook/finance/expenses/

**A. Third Party Liability**

Purchase the liability insurance that is excess of the standard inclusion of State minimum coverage in the rental agreement at the rental agency. GitLab's insurance policy provides liability insurance for rental cars while conducting company business, but it may be excess over any underlying liability coverage through the driver or credit card company used to purchase the rental.

Purchase the liability offered at the rental counter if there are Non-US Team Members renting autos in the US or Canada. While workers' compensation would protect an injured US Team Member, other passengers may have the right to sue. To ensure that GitLab has protection when a Non-US Team Member invites another person into the car we recommend the purchase of this insurance when offered at the rental counter.

**B. Physical Damage - Collision Damage Waiver**

Do Not purchase the Collision Damage Waiver offered at the rental counter. GitLab purchases coverage for damage to rented vehicles. If travel to Mexico is required, purchase the liability insurance for Mexico offered at the rental counter. You should verify that the rental agreement clearly states that the vehicle may be driven into Mexico and liability coverage will apply.

Countries other than the US and Canada:

- Third Party Liability
  - Purchase the liability insurance offered at the rental counter when traveling outside the US and Canada. Automobile Bodily Injury and Property Damage Liability insurance are required by law in almost every country. Please verify this coverage is included with the rental agreement.
- Physical Damage - Collision Damage Waiver
  - Purchase the Collision Damage Waiver or Physical Damage Coverage offered by the rental agency when traveling outside the US and Canada.

In the event of an accident resulting in damage to the rental car, the Non-US rental agency will charge the credit card used to make the reservation with an estimated amount of repair costs if insurance is not purchased. If this happens, GitLab does not purchase Foreign Corporate Hired Auto Physical Damage Coverage to reimburse for damages.

**Expense Type / Navan Policy Category:** Rental cars

#### Global Travel and Expense Policy: Hotels

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- When you book Hotels through Navan Travel, hotel room charges and the applicable taxes will be paid directly by GitLab through a central virtual card - the same way the company handles flights and train travel. The virtual card details will appear in Navan, our travel and expense platform, 24 hours before check-in and the hotel will automatically charge your room and taxes to this card.
- If you do not incur any additional hotel charges, there will be no need to submit an expense report for your stay.
- You will still be required to provide a personal credit card at check-in for any potential charges, such as room service, parking, minibar, or other extras.
- Incidental expenses that are business-related and within policy still are required to be submitted through an expense report.
- Further information can be found on [Navan Help Centre](https://app.navan.com/app/helpcenter/articles/travel/myself/booking-hotels/virtual-cards-for-pay-at-hotel-bookings)
- When hotel rooms are booked outside Navan - approval required by Manager and AP Admin.
- Hotel stays are reimbursable up to $300 USD (or equivalent local currency) inclusive of tax per night for standard rooms, with a 7 day booking lead time.
- However, the lodging policy in Navan is set up as a “Dynamic Policy” which calculates a fair market price for every search based on travel dates and destinations. This allows for some room in price in case the $300 USD limit is really not applicable to that area. And similar to airfare, any purchases that are over 20% of the Dynamic Policy will be flagged for further review by your manager.
- Always choose the refundable room booking unless the only available option is a non refundable room.
- The exception is the Corporate Events hotel room blocks organized by the internal team or if the conference hotel room block has better pricing than Navan.
- The hotel room block's pricing is generally within the bounds of the $300USD/night and in the event it is over that amount, please contact the AP team for an exception to be granted.
- Conference hotel room blocks or Corporate Events organized blocks will still need to be charged to a personal credit card and then submitted for reimbursement via Navan Expense.
- Always bring a credit card with you when traveling for company business if you have one. Hotels will generally expect you to have a physical credit card to present upon check-in. This credit card will be kept on file for the duration of your stay. Even if your lodging was pre-paid by the company or by using a company credit card, the Hotel may still require a card to be on file for "incidentals".

##### Global Travel and Expense Policy: Additional Hotel Guidelines

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Dry cleaning is allowable if the stay is over 5 days. Room service is allowable as a meal for e.g. breakfast/lunch/dinner.
- Meals are to be segregated from the hotel bill and tagged under "Meals Company Provided" Category.
- Parking must be segregated and tagged under "Transportation".
- Movies, mini bars are not allowed as a claim.

##### Global Travel and Expense Policy: Booking accommodations through Airbnb

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- To be booked on the AIRBNB platform. Same restrictions in amount applies as the hotel expense.
- Booking through Airbnb is permitted if it is cheaper than a hotel stay for your trip
- Team Member to submit a manual expense in Navan using expense type "Lodging" and attach the receipt/invoice.

##### Global Travel and Expense Policy: Self Stay Incentive Policy

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- If you decide to stay with friends or family instead of a hotel / Airbnb for a business trip, you may expense up to a $50 appropriate host/hostess gift.

**Expense Type / Navan Policy Category:** Lodging

#### Global Travel and Expense Policy: Meals: Company Provided while Traveling

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Meals while traveling on Company business  are reimbursable, up to $120 USD (or local equivalent currency) per day.
- Each Team Member must submit their own receipts for reimbursement, so ensure to separate billing when going to meals with groups of Team Members. If this is not practicable to do due to the group size, then the most senior Team Member present should pay the bill and submit for reimbursement.
- To be used for team activities and food/beverages associated with travel on Company business. Refer to our Travel Handbook Page.
- Tips are acceptable up to 20% and should be detailed accordingly in the description box. This should be included in the final price to stay within the Policy limits. For US team members, cash tips under $50 do not need a receipt.
- Please also add a description for the trip/reason for travel.

**Expense Type / Navan Policy Category:** Traveling: meals for myself

#### Global Travel and Expense Policy: Traveling: Team Events and Meals

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- To be used for team activities and food/beverages.
- Each Team Member must submit their own receipts for reimbursement, so ensure to separate billing when going to meals with groups of Team Members. If this is not practicable to do due to the group size, then the most senior Team Member present should pay the bill and submit for reimbursement.
- $80 limit per person per meal.
- Tips are acceptable up to 20% and should be detailed accordingly in the description box. This should be included in the final price to stay within the Policy limits. For US team members, cash tips under $50 do not need a receipt.
- Please also add a description for the trip/reason for travel.

**Expense Type / Navan Policy Category:** Traveling: Team Events and meals

#### Global Travel and Expense Policy: Mileage

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Based on Mileage driven and calculated by Navan. Team Members are prompted by Navan to enter their start and end locations.
- Mileage is reimbursed according to local law, e.g.  US rate per mile, rate per km in the Netherlands, or rate in Belgium. Refer to "How Mileage Rates are Based" section below.
- Should Show Start and End point of trip in Navan.
- Please include a reason for the trip in the description box.
- Team Members cannot claim both mileage and Electric Vehicle charging fees.

##### Global Travel and Expense Policy: How Mileage Rates are Based

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- The mileage rate is based on your legal entity's mileage rates for the current year. These will be updated yearly for tax compliance.
- However, for the following entities (due to limited visibility online), the default rate is set at $.50/mile… so please update the rate on your mileage if needed to match your local compliance laws: GitLab IT BV, GitLab Korea and GitLab Japan.

**Expense Type / Navan Policy Category:** Distance Driven

#### Global Travel and Expense Policy: Train

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- The Train policy in Navan is set up as a "Dynamic Policy" which calculates a fair market price for every search based on travel dates and destinations. Any purchases that are over 20% of the Dynamic Policy will be flagged for further review by your manager.  Also note that anything booked outside of Navan will flag as "Out of Policy", and will need to be reviewed by your manager and the AP team.
- Trains booked through Navan will be paid by GitLab travel card.
- Train rides must be standard cabin class with a 14 day booking lead time.
- If you travel more than 3 train trips (6 segments) per quarter, and they are over 5 hours in duration; we will allow you to upgrade one class on the train.
- Yearly or Monthly Rail Discount cards are not reimbursable.

**Expense Type / Navan Policy Category:** Train travel

#### Global Travel and Expense Policy: Transportation/Parking

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Parking, Tolls, Taxi, Uber pertaining to travel to/from GitLab events, clients, or conferences is acceptable. Team Members are not permitted to expense both fuel/EV charging fees and mileage.
- Full Description of Trip should be stated in the Description box.
- Ground Transportation (taxis, ubers) at $300 limit per round trip and $150 limit for single trip.
- Parking and tolls  at $150 limit per day.
- All items booked which are over the limits set will need to have manager approval attached to the claim.

**Expense Type / Navan Policy Category:** Public transport, tolls & parking

#### Global Travel and Expense Policy: Travel (Other)

Source: https://handbook.gitlab.com/handbook/finance/expenses/

##### Global Travel and Expense Policy: Internal Conferences and Meetings

Source: https://handbook.gitlab.com/handbook/finance/expenses/

If you are traveling to attend an internal GitLab conference or meeting (e.g., R&D Summit, SKO, President's Club, Team Off-site), please follow the travel guidelines provided for that specific event rather than this general Travel Policy. Event-specific guidelines may differ from standard business travel policy in areas such as airfare, hotel, and class of service.

##### Global Travel and Expense Policy: Travel Dates - Days before and after

Source: https://handbook.gitlab.com/handbook/finance/expenses/

The company will cover all work-related travel expenses. This includes lodging and meals during the part of the trip that is work-related. Depending on the distance of your travel, it can also include one day before and one day after the work related business. For example, if you are attending a 3 day conference in a jet lag-inducing location, the company will cover your lodging and meals those 3 days as well as one day before and one day after.

##### Global Travel and Expense Policy: Internet - Travelling

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Internet while traveling is reimbursable for up to $50 USD (or local equivalent currency) per day.
- Please provide trip details on the description box.

**Expense Type / Navan Policy Category:** Traveling: internet access

#### Global Travel and Expense Policy: CRO Organization Guidelines

Source: https://handbook.gitlab.com/handbook/finance/expenses/

**Field FAQs**

- [Field CRO T&E Changes](https://docs.google.com/document/d/1O-E-tOAZowM5_sQnbuQeglrxXWepimsembOKSUQP_lE/edit?usp=sharing).

**Field Manager FAQs**

- [Field Manager CRO T&E Changes](https://docs.google.com/document/d/1hKT1iXR2Hv1eMhtXAhbftAFTyd_xgemAdK3x969x0nw/edit?usp=sharing).

##### Global Travel and Expense Policy: Supporting nursing mothers

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- If you are nursing while traveling on GitLab approved business, you can reimburse costs in order to travel with breast milk or ship your breast milk back home.
- You can expense:
  - Fees associated with a milk shipment service, such as MilkStork.
  - If a milk shipment service is unavailable, you may expense the cost of checking a bag while flying
  - Coolers or containers to store breast milk while traveling
  - Shipment costs and materials, including dry ice, packaging, styrofoam coolers, and labels.
- Check with your health plan to see if you are eligible for reimbursement for the cost of a breast pump or any other supplies.

- **Expense Type / Navan Policy Category:** Other
- **GL Code NON-COGS:** 6080 - Other Travel- Visas, Permits, Covid Tests
- **GL Code COGS:** 5080 - Other Travel- Visas, Permits, Covid Tests COGS

##### Global Travel and Expense Policy: Personal Bookings

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- In Navan, you have the ability to book Personal trips.
- Note that when selecting this option, a personal credit card will be required at time of booking.
- Personal trips will not have the option to be added to the GitLab invoice.

#### Global Travel and Expense Policy: 4.1 NON-TRAVEL RELATED EXPENSES

Source: https://handbook.gitlab.com/handbook/finance/expenses/

##### Global Travel and Expense Policy: Books (Audio/E-Books included)

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Books are reimbursable if used to optimize your job position.
- Limit is set to $60/year.

**Expense Type / Navan Policy Category:** Books, dues & subscriptions

##### Global Travel and Expense Policy: Business Cards

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Business cards are ordered from Moo as per the instructions provided by the People Operations team.
- To be ordered via Moo, attach a receipt from Moo. Refer to the [Ordering Business Cards](https://internal.gitlab.com/handbook/people-group/people-operations/people-operations/frequently_requested/#ordering-business-cards) handbook page.
- Limit is set at $150 per quarter.
- Expenses higher than this limit require manager's approval via email. The email should be attached to the expense transaction as an additional receipt.

**Expense Type / Navan Policy Category:** Office Supplies

##### Global Travel and Expense Policy: Co-Working Space - Monthly

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Coworking space is reimbursable for monthly space and one-off days during business travel. Pre-Approval is needed prior to submitting claims.
- $700.00 Limit per month.
- The space should be located within a commutable distance (+-50km) of the Team Member's primary residence in their country of employment, with exception to One-off days (day passes) if the Team Member is traveling for business. This is for tax reasons.
- Co-working spaces must be professionally managed facilities whose primary business purpose is providing shared workspace services. Leasing of apartments, private properties, or facilities where co-working is offered as a secondary or ancillary service (such as gyms, country clubs, golf clubs, hotels, cafes, or recreational venues) is prohibited. Only dedicated co-working providers whose core business model centers on workspace rental are acceptable.
- Coworking space is not reimbursable while on personal travel.
- If more than 5 days are booked in the month, then Manager and Finance approval (via submitting a request under the `Expenses -> General Expenses` page of [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/)) is required and needs to be obtained prior to submission of expenses.
- Copy of approved email must be submitted with first month submission.
- No contracts are allowed to be under the GitLab name and it must be under the Team Members name.
- The co-working space must be submitted monthly in the month it pertains to with full receipts to be provided.
- GitLab will not cover security deposits or advance payments for co-working space.
- Travel to and from the co-working space, parking, meals, beverages, access cards, insurance and other additional expenses in a co-working facility are not reimbursable. Only the rent for the space is reimbursable.
- If co-working space is used together with a combination of working from home, we will allow the reimbursement of the internet cost for where you spend most of your time. i.e. if you expense a co-working space for a full month then internet for home cannot be expensed. If you expense co-work for a few days in a month then home internet can be expensed in full.

- **Expense Type / Navan Policy Category:** Co-working Space - Monthly
- **GL Code NON-COGS:** 6076 - Coworking Space
- **GL Code COGS:** 5076 - Coworking Space COGS

##### Global Travel and Expense Policy: Co-Working Space - Daily Office Pass

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Up to 5 One-off Days in a calendar month related to co-working space do not require Manager or Finance approval.
- $100.00 Limit per day
- All other Applicable Rules are the same as monthly above.

- **Expense Type / Navan Policy Category:** Co-working Space - Daily Office Pass
- **GL Code NON-COGS:** 6076 - Coworking Space
- **GL Code COGS:** 5076 - Coworking Space COGS

##### Global Travel and Expense Policy: Conferences

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- All costs associated with attending a conference to represent GitLab are reimbursable and an approved [G&D request in Compass](https://handbook.gitlab.com/handbook/people-group/learning-and-development/growth-and-development/) (for requests opened before June 23, 2026, the approved G&D GitLab issue) will need to be noted in the expense report upon submission. Please refer to the [Growth and Development handbook page](https://handbook.gitlab.com/handbook/people-group/learning-and-development/growth-and-development/) for further details and requirements. The reimbursement limits currently denoted in the Growth and Development handbook page do not include the cost of travel to and from the conference, so please ensure you have Manager approval for the cost of the travel.
- Select classification or tag "Growth and Development" in Navan when you create expenses.
- Needs to have an approved G&D request in Compass (for requests opened before June 23, 2026, the approved G&D GitLab issue), which will be reviewed by AP Admin.
- No conference expense, with the exception of travel, should be allowed outside of G&D, unless the Team Member is a speaker for an event or required to attend an event for job related responsibilities (i.e. staffing or sales).

**Expense Type / Navan Policy Category:** G&D (Growth & Development)

##### Global Travel and Expense Policy: Equipment

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- These amounts were set after a thorough analysis and review of Team Members' expense data during the previous two years and benchmarked with other remote companies. Anything over this amount will be at the expense of the Team Member and no exceptions will be made.
- As you onboard and start your GitLab journey, new hires will receive a 1,500 USD (or equivalent local currency) stipend to help you towards setting up your home office in your first year. Purchase the items you need using your own funds and submit a claim in Navan for reimbursement. Select the Expense Type: Work From Home – New Hire Stipend.
- Existing Team Members will get a yearly refresh of 500 USD (or equivalent local currency) to purchase upgrades, replacements, or enhancements to your home office setup. This only applies to Team Members who have been employed the entire previous calendar year. This excludes laptops - please connect with the IT team if you require a replacement laptop.
- We want you to set up your office the way you want it. Although we don't want to put any restrictions regarding which office equipment you may purchase, we would like to outline what is covered under the term Office Equipment.
- What's included - Essential items which you will need to ensure you are able to perform your role in GitLab should include chair, desk, monitor, Laptop (provided), headset, external mic, external keyboard and external mouse.
- Further to this, items like additional monitors, laptop stand, external webcam, supplementary lighting, laptop bag/case, can also be considered and expensed using the Stipend/Allowance.
- Any items outside this will fall under an exception to the policy and will require approval prior to purchase via the Compass process - `Expenses -> Home Office Equipment` page of [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/).
- In addition the following items are not reimbursable: Phones, watches, smart speakers, smart TVs/smart monitors, walking pads/treadmills,tablets, book shelves, shelves, Cabinets, other furniture, wifi Mesh, Routers, Extenders/Boosters.
- Purchasing from Private Sellers (e.g. either new or used equipment) is allowed. To expense them, attach the screenshot of your transaction with the seller showing the amount agreed upon, payment method, and item details in the description field. If paid via online transfer, attach the receipt for back up.
- If you have any doubts please connect with the Expense Team by submitting a request under the `Expenses -> Home Office Equipment` page of [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/). Please note that these purchases are still reviewed by your manager and accounting teams, and any misappropriation of these funds will be flagged.

###### Global Travel and Expense Policy: New Hires- 1,500 USD (or equivalent local currency) Guidelines

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Purchase the items you need using your own funds and submit a claim in Navan for reimbursement. Select the Expense Type: Work From Home – New Hire Stipend.
- Please ensure any equipment purchased is compliant with policy. See below for listing.

###### Global Travel and Expense Policy: Existing Team Members- 500 USD (or equivalent local currency) Refresh Guidelines

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- This is a yearly refresh amount. It will reset at the beginning of each calendar year (January 1 to December 31).
- The Navan Virtual Card cannot be used for the yearly refresh. Team Members should use their own method of payment and submit their expenses in Navan.
- Any unused funds will not roll over to the next year.
- Team Members hired within the previous calendar year are not eligible. For example, a Team Member who started 2023-05-10 will get their first refresh amount on 2025-01-01.

### Global Travel and Expense Policy: Approved WFH Equipment List

Source: https://handbook.gitlab.com/handbook/finance/expenses/

#### Global Travel and Expense Policy: Computer Equipment/Other

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Keyboard
- Mouse
- Webcam
- Monitor(s) and monitor stands
- External microphone
- Headphones or headset
- Docking station or USB hubs
- Cables and Adapters
- Privacy Screen
- Replacement for Laptop battery
- Replacement for Laptop charger

#### Global Travel and Expense Policy: Furniture

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Desk or Work Table
- Ergonomic office chair
- Footrest
- Laptop Stand

#### Global Travel and Expense Policy: Lighting & Environmental

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Desk Lamp or task lighting
- Whiteboard or bulletin board

#### Global Travel and Expense Policy: Other

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Printer, scanner, or all-in-one device
- Shredder
- Laptop bag/case
- Mouse Pad
- Wrist rest
- Power strip

**Expense Type / Navan Policy Category:** Work from home

#### Global Travel and Expense Policy: Team Member Significant Life Events and Team Member Gifts

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Cash or cash equivalents, such as gift cards, are not allowed; Qualified gifts are capped at $125 per transaction.
- Managers are able to send Gifts and Flowers on behalf of their team members in acknowledgment of significant life events such as well wishes ahead of surgery, or the loss of a loved one. Baby gifts are not reimbursable as GitLab already sends them a [gift](https://handbook.gitlab.com/handbook/people-group/celebrations/#new-parent-swag).
- Any People Manager can send a gift or flowers to any Team Member at GitLab to let them know they are thinking about them. Examples include:
  - A new Team Member recently purchased a new home and shared their news with others. A People Manager sends a "Home Sweet Home" doormat as a congratulatory gift.
  - While working a People Manager noticed a Team Member's children in the background of a Zoom call and surprised the kids with a new game.
  - A Team Member wasn't feeling well, which was noticed by a People Manager who sent a care package of food as a 'get well soon' gesture.
- The cost of the gifts and flowers provided to GitLab Team Members will be allocated to the senders departmental budget. The allowable cost for gifts is up to $125 USD (including shipping) per gift.
- If you would like to buy holiday gifts for your team, these need to be done personally and should not be expensed.
- People Managers are to use their own personal card for expense reimbursement. People Managers will need to be sure to use Team `EmployeeGiftsFlowers` and the account 6028 in Navan Expense for the expense.
- For further questions regarding expensing of gifts and flowers, please reach out to the AP team by submitting a request under the `Expenses -> General Expenses` page of [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/).

- **Expense Type / Navan Policy Category:** Gifts - internal
- **Classification:** EmployeeGiftsFlowers

#### Global Travel and Expense Policy: Internet

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Monthly service charges for the internet are reimbursable, but GitLab will not reimburse for any initial setup, equipment, change fees, or monthly insurance charges.
- Please expense internet costs monthly, reflecting current charges only (even if you pay by a different cadence).
- For Team Members in the Netherlands:
  - If you have not already completed the form as part of onboarding with our Netherlands payroll provider, fill in and sign the [Regeling Internet Thuis](https://docs.google.com/a/gitlab.com/document/d/1J70geARMCjRt_SfxIY6spdfpTbv_1v_KDeJtGRQ6JmM/edit#heading=h.5x5ssjstqpkq) form and send it to the HRSavvy team at payroll@savvy-group.eu. Please do not expense your Internet costs via Navan - these will be rejected.
  - If your address changes or the amount changes, please send a new form to the HRSavvy team, along with the invoice/letter for processing.
- This is a taxable expense for GitLab Ltd. United Kingdom Team Members assuming that the internet connection is used partially for personal use as well as business use.
- Policy is set at $100 - claims above this amount will not be reimbursed. The limit has been reviewed and set to cover standard costs across all markets; individual exceptions are no longer assessed at the claim stage.
- Itemized Receipt required.
- If an itemized bill is not available, costs will only be reimbursed for the element relating to Internet Access, i.e. if you pay for tv, internet and phone, the invoice should be divided by 3/# of services and we will pay this value only.
- No hardware costs for internet service is reclaimable. This includes routers, extenders/boosters, etc.
- If co-working space is used together with a combination of working from home, we will allow the reimbursement of the internet cost for where you spend most of your time. i.e. if you expense a co-working space for a full month then internet for home cannot be expensed. If you expense co-work for a few days in a month then home internet can be expensed in full.
- Team members for GitLab GmbH (Germany) should refer to this [page](https://handbook.gitlab.com/handbook/finance/payroll/) for their country's specific guidelines of this expense.

**Expense Type / Navan Policy Category:** Internet access

#### Global Travel and Expense Policy: Laptops, insurance and repairs

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- All laptops are purchased through GitLab unless a Team Member is in a region where GitLab cannot deliver a laptop.
- Team Member laptops can be refreshed after three years of employment. If a Team Member needs a replacement laptop due to damage, they must reach out to IT via an issue before purchasing a new one. See [Laptop handbook page](https://handbook.gitlab.com/handbook/eta/corporate-it/end-user-services/access-requests/) for your reference.

##### Global Travel and Expense Policy: Repairs to company issued equipment

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- If you need to replace a battery, laptop charger, or something small that does not affect the productivity or speed of the device, please go ahead and get that small item replaced and expensed.
- The category to use in Navan is 'Office Supplies'.
- Please get approval from your Manager if your equipment appears to be damaged, defective, or in need of repair
- Business Operations can advise on next steps to ensure you have the proper equipment to work.
- For loaner laptops: Do not hesitate when expensing a loaner laptop while your primary laptop is being repaired.
- Use your best judgment identifying a local vendor. Please check out our Laptop Repair page for more info.
- Needs to have an approved issue from the IT team.
- AP Admin needs to review expense for approved issue.

**Expense Type / Navan Policy Category:** Office Supplies

#### Global Travel and Expense Policy: Marketing- related expenses

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Small purchases for marketing events which are under $5,000 USD and which cannot be paid through the Procurement Process (Zip) are reimbursable.
- Up to $5,000 can be expensed via Navan.
- >$5,000 needs to go through the procurement process in [Zip](https://handbook.gitlab.com/handbook/business-technology/enterprise-applications/guides/zip-guide/).

- **Expense Type / Navan Policy Category:** Marketing
- **GL Code NON-COGS:** Multiple- will be required to choose GL account
- **GL Code COGS:** Multiple- will be required to choose GL account

#### Global Travel and Expense Policy: Meals with Clients and Partners

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Team Members are prohibited from providing anything of value, including meals, to any government official, government Team Member, or government representative (including any government prospects and government customers).
- Meals are otherwise reimbursable, however Team Members should be mindful of budget while claiming meals with clients and partners.
- $80 limit per person per meal.
- All Participants should be added (both internal and external participants) in the section provided.
- Please also add a description for the meal/event.
- The bill should be paid by the most senior Team Member present and submitted for reimbursement by that Team Member.

**Expense Type / Navan Policy Category:** Entertaining clients

#### Global Travel and Expense Policy: Office Supplies & consumables

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- To maintain your home office equipment, certain items may be required from time to time. Please see list below for acceptable office supplies and consumables.
- Limit is set at $50.00 per month.

### Global Travel and Expense Policy: Approved Office Supplies List

Source: https://handbook.gitlab.com/handbook/finance/expenses/

#### Global Travel and Expense Policy: Office Supplies

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Printer ink, toner, and paper
- Stapler
- Hole punch
- Paperclips
- Pens and pencils
- Notebooks
- Document shredding fees

**Expense Type / Navan Policy Category:** Office Supplies

#### Global Travel and Expense Policy: Phone Service

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Monthly service charges for cell phones are reimbursable for Team Members whose phones are vital to their position.
- Policy is set at $100 - claims above this amount will not be reimbursed. The limit has been reviewed and set to cover standard costs across all markets; individual exceptions are no longer assessed at the claim stage.
- A note that Team Members using their phone service outside of their country should try to obtain a contract which includes roaming services.
- Itemized Receipt required.
- If itemized bill is not available, then the costs will only be reimbursed for the element relating to Phone Service, i.e. if you pay for tv, internet and phone, the invoice should be divided by 3/# of services and we will pay this value only.
- Only the employee's portion of a family plan is reimbursable.
- Actual cell phone, phone accessories, and monthly hardware costs are not reimbursable.
- In addition Tablets, Watches, Phone Devices are not reimbursable.

**Expense Type / Navan Policy Category:** Cell phone

#### Global Travel and Expense Policy: Postage/Shipping/Customs Fees

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Postage/shipping/custom charges related to the sending and or receiving of work documentation or special packages can be reimbursed.
- Limit is set at $100.00 per transaction before being flagged for approval.

**Expense Type / Navan Policy Category:** Shipping & postage

#### Global Travel and Expense Policy: Professional dues, membership fees

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- For bar license dues / fees, Team Members who are employed by GitLab as an attorney will supply evidence of payment for such fees and expensed via Navan.
- Other costs associated with professional dues and membership fees are reimbursable and an approved G&D request in Compass (for requests opened before June 23, 2026, the approved G&D GitLab issue) will need to be noted in the expense report upon submission.
- Select classification or tag "Growth and Development" in Navan when you create expenses.
- AP Admin needs to review expenses for approved issue.

**Expense Type / Navan Policy Category:** G&D (Growth & Development)

#### Global Travel and Expense Policy: Software

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- No software subscriptions are reimbursable.
- Team Members that would like to purchase software will need to go through the Procurement process.
- Please follow the Guidance from the [Individual Use Software Handbook Page](https://handbook.gitlab.com/handbook/finance/procurement/individual-use-software/).

#### Global Travel and Expense Policy: Swag

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- All Swag related to customers, your team, events, giveaways, TMRG's, etc., are not to be expensed.
- For conferences, any gifts or swag related items to be given out are not to be expensed.
- Please refer to the [Merchandise Workflow Guidance](https://handbook.gitlab.com/handbook/marketing/brand-experience/merchandise-handling/#swag-shop) in the Handbook before asking for an exception.

#### Global Travel and Expense Policy: Team Building

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- To be used for team activities and food/beverages associated with special team events. Amount allowed is dependent on their department budget for the year.
- Team members to please use T&E accounts for their own individual expenses relating to any team building events (ie meals, travel, transportation) and tagging the classification to "FY26 Team Building Budget"
- In FY26, each e-group member has been allocated a budget per quarter for FY26-Q2 to FY26-Q4 for team building events.
- Each e-group member can use their discretion when using the budget.
- The budget should be used within the quarter the funds are allocated and unused funds cannot be moved to a different quarter.
- This budget should cover leadership offsites, Team Members get togethers, the holiday party and other virtual fun events.
- In Navan, the Team Member must code any related expense to GL code "Team events & meals" and Classification (under optional details) "FY26 Team Building Budget".
- The expense needs to be submitted in the same month as the event or if not possible due to the timing of the event, the latest acceptable submission will be before the end of the fiscal quarter that the event took place.

- **Expense Type / Navan Policy Category:** Team members to please use T&E accounts for their own individual expenses relating to any team building events (ie meals, travel, transportation)
- **Classification:** FY26 Team Building Budget

#### Global Travel and Expense Policy: Training/Tuition

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- All costs associated with training or tuition are reimbursable.
- An approved [G&D request in Compass](https://handbook.gitlab.com/handbook/people-group/learning-and-development/growth-and-development/) (for requests opened before June 23, 2026, the approved G&D GitLab issue) will need to be noted in the expense report upon submission.
- The Growth and Development benefit is managed in partnership by the Total Rewards and Learning and Development team.
- Select classification or tag "Growth and Development" in Navan when you create expenses.
- AP Admin needs to review expense for approved issue.

- **Expense Type / Navan Policy Category:** Other
- **GL Code NON-COGS:** 6065 - Training & Development
- **GL Code COGS:** 5065 - Training & Development COGS

#### Global Travel and Expense Policy: VPN Subscription

Source: https://handbook.gitlab.com/handbook/finance/expenses/

1. Starting July 15, 2026, GitLab no longer reimburses personal VPN subscriptions (such as ExpressVPN, Proton, Mullvad, and similar services) through expense claims.
2. Team members who need VPN access should use [NordLayer](https://handbook.gitlab.com/handbook/security/corporate/systems/vpn/setup/), GitLab's company-provisioned VPN solution; the linked setup guide covers installation instructions. Moving to one centrally managed VPN gives us the same protection you expect from a personal VPN while improving security oversight and access management, replacing a patchwork of individual subscriptions with one consistent experience.
3. See the [Loop announcement](https://theloop.gitlab.com/site/e947523a-9702-4e8f-807f-f6da61fa53d5/page/f7c6610f-0e5f-4867-9fda-e9bce0a249c4) (internal only) for more details on why we're making this change.
4. Questions? Drop a note in the `#it_help` Slack channel.

#### Global Travel and Expense Policy: Visas/Permits/Covid Tests

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Travel Visas, Travel Permits, Covid Tests pertaining to travel to/from GitLab events, clients, or conferences is acceptable.
- Please provide a detailed description of expenses in the description box.
- Will flag approval required by AP Admin.

- **Expense Type / Navan Policy Category:** Other
- **GL Code NON-COGS:** 6080 - Other Travel- Visas, Permits, Covid Tests
- **GL Code COGS:** 5080 - Other Travel- Visas, Permits, Covid Tests COGS

#### Global Travel and Expense Policy: 4.3 Missing Receipt Affidavit

Source: https://handbook.gitlab.com/handbook/finance/expenses/

If a Team Member is missing a receipt, a Missing Receipt Affidavit will need to be completed and attached to the expense when submitted. Missing Receipt Affidavit located [here](https://docs.google.com/spreadsheets/d/179q0Wos-CemLCe1uxgMpZ80JukSC4KYx8JICFgHzN0I/edit?usp=sharing) (please ensure to make a copy). When attaching the receipt affidavit, the Team Member should attach the document as a PDF.

#### Global Travel and Expense Policy: 4.4 Reimbursement Payout Timelines

Source: https://handbook.gitlab.com/handbook/finance/expenses/

The procedure by which reimbursable expenses are processed varies and is dependent on contributor legal status (e.g. independent contractor, Team Member) and subsidiary assignment.

#### Global Travel and Expense Policy: Legal entities

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Team Members must submit their expenses through Navan.
- Expenses for GitLab Inc, GitLab Federal, GitLab Ltd (UK), GitLab BV (Belgium and Netherlands), GitLab GmbH (Germany), GitLab PTY Ltd (Australia and New Zealand), GitLab GK (Japan) GitLab LTD (Ireland), GitLab Israel Ltd., GitLab Korea Limited, GitLab Canada Corp and GitLab Singapore PTE. LTD. are reimbursed via Navan within 7 business days for the expenses within policy or after approval by the Accounts Payable team (for out of policy expenses).
- The Team Member's bank account must be set up in Navan in order for payment to complete.
- Expenses for GitLab France S.A.S and GitLab BV Finland must be submitted and approved by the Accounts Payable team (for out of policy expenses) on or before the 3rd of each month to ensure it is included in the current month's payroll.
- Navan will be implementing a Batched Payment system for team members who are reimbursed directly through Navan. If you submit multiple expenses during the week, Navan will batch these expenses into one single weekly payment that will be paid out on Mondays. These payments will include all approved expenses up until the Sunday evening prior, and should hit the team member’s bank accounts on Tuesday or Wednesday.

##### Global Travel and Expense Policy: PEO (Professional Employer Organization/ Employer of Record and not a GitLab entity or Branch)

Source: https://handbook.gitlab.com/handbook/finance/expenses/

**PEO Locations**

- The list of locations under a PEO can be found [on the payroll page](https://handbook.gitlab.com/handbook/finance/payroll/).
- Team Members must submit their expenses through Navan.
- All expenses must be submitted and approved by the Accounts Payable team (for out of policy expenses) on or before the 3rd of each month to ensure it is included in the current month's payroll.

**Papaya Italy**

Team members hired in Italy under the Dirigente classification submit expenses via GitLab's expense system, Navan, but Papaya also requires their own template to process business expenses through payroll. Navan does not automatically pay out expenses for PEO workers, so manual submission to Papaya is required in addition to Navan.

**Expense Submission Process for Business Travel**

1. Team member downloads & completes [Papaya's expense template](https://docs.google.com/spreadsheets/d/1r57rC76gu_0buvpmB1kLgGBz1dbIFWv_/edit?usp=sharing&ouid=105940045311062226254&rtpof=true&sd=true) for each trip or expense. **Note**: Each trip must be submitted on a separate template; multiple trips cannot be combined into one.
2. Team member saves the completed template as a PDF.
3. Team member uploads the PDF to Navan alongside their receipts, as normal.
4. Payroll adds the approved expenses to that month's payroll changes and submits them to Papaya for processing by the agreed cut-off for the relevant month.

**Business Travel vs. Day-to-Day Expenses**
Business travel expenses (flights, accommodation, etc., typically for trips of more than 1 day) must be submitted separately from day-to-day expenses.
For business trips, each entry in the template must include: location, duration, purpose, and supporting screenshots/receipts.

**iiPay**

- Team Members must submit their expenses through Navan.
- All Individual contractors or C2C, with exception of Nigeria will be reimbursed by iiPay by the 22nd of each month. All expenses must be submitted and approved by the Accounts Payable team (for out of policy expenses) by the 3rd of each month to be included in the current month payment. For contractors with C2C status, be sure to contact the Payroll team via Compass and submit a request under the `Expenses -> General Expenses` page of [Compass](https://handbook.gitlab.com/handbook/eta/corporate-it/compass/compass-guide/) if you need to set up a separate bank for your expense reimbursement.

**CXC Global**

- The list of CXC countries can be found [here](https://handbook.gitlab.com/handbook/people-group/employment-solutions).
- Team Members must submit their expenses through Navan.
- All expenses must be submitted and approved by the Accounts Payable team (for out of policy expenses) on or before the 3rd of each month to ensure it is included in the current month's payroll.
- GitLab Payroll Team will send the approved expense amount to CXC EMEA Payroll to include with the monthly salary.
- Team Members must include the approved expense amount on their monthly invoice as well.

#### Global Travel and Expense Policy: 4.5 Submitting Expenses on Behalf (or Requested By) Team Member's Manager

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- A Team Member submitting expenses on behalf of their manager is a violation of our Expense policy and GitLab's internal controls. The AP team will review these on a quarterly basis during their review of the quarterly Manager issue. If this is found during the expense review process, the following actions will take place:
  - AP Admins to notify the Team Member, the Team Member's manager, the Team Member manager's manager, and Finance leadership team of the violation.
  - The expense is to be repaid to GitLab immediately and the Team Member's manager will need to resubmit the expense themselves.

### Global Travel and Expense Policy: 5. Physical Cards

Source: https://handbook.gitlab.com/handbook/finance/expenses/

Please see Navan Physical Card policy [here](https://handbook.gitlab.com/handbook/finance/accounts-payable/corp-credit-cards/).

### Global Travel and Expense Policy: 6. Purchase Cards

Source: https://handbook.gitlab.com/handbook/finance/expenses/

**Navan Purchase Card**

These virtual cards within Navan are only utilized by the AP team, and they are used solely for providing new Team Members with a $1,500 USD (or local currency equivalent) stipend for their home office set up. These cards were set up to ensure that Team Members do not spend outside of this amount, as well as ensuring the stipend is only available during their first year of employment. Within the controls in Navan, these cards are only accessible to the AP Admins team, and are not accessible to Team Members.

### Global Travel and Expense Policy: 7. OTHER

Source: https://handbook.gitlab.com/handbook/finance/expenses/

#### Global Travel and Expense Policy: Setting up your Navan Account

Source: https://handbook.gitlab.com/handbook/finance/expenses/

Below is some more information to help you get set up with your [Navan](https://navan.com/) account.

- Log into Okta and click the Navan tile.
- Once you are in your dashboard, make sure to set up your info in your profile (see link from drop down menu under your name).
- Add your passport information to your profile (only passport information is accepted), this will populate your info directly when booking a flight.
- Team members can view if their reimbursements have been processed successfully or failed on both mobile and desktop versions. If the reimbursement fails, the team member will receive a notification and how to fix it in Navan.
- Now let's start booking!

#### Global Travel and Expense Policy: Navan End Users Guide

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Please refer to the [Navan End Users Guide](https://handbook.gitlab.com/handbook/business-technology/enterprise-applications/guides/navan-expense-guide/) for instructions on how to use the Navan Expense Tool. Any related questions can be directed to the team via Compass.

#### Global Travel and Expense Policy: Navan Loyalty Program

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Travelers earn Navan Loyalty Points when booking hotels in Navan.
- Users who book hotels for others will also earn loyalty points.
- The Navan Loyalty Program is visible in the platform, with a new loyalty program profile page to track your earn and redemption activity. Team members are able to redeem loyalty points for personal travel hotels. Users can redeem as little or as many loyalty points as desired - they can pay partially with loyalty points  and partially with a personal credit card if team members don't have enough loyalty points  to cover the full cost of the booking. Loyalty Points will be a form of payment on checkout when selecting a prepaid hotel rate.
- All loyalty points  can be retained by a user when they leave their company by activating a personal-only account. Companies cannot take back earned rewards.

#### Global Travel and Expense Policy: Sustainable travel considerations

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- Even as an all-remote company, GitLab recognizes that some travel is necessary. These considerations aim to reduce the environmental impact of travel:
- Prefer virtual meetings and attendance over personal meetings, except when the event's objective is enhanced by meeting in real life.
- For short-distance travel, consider ground travel over air travel for information on short distance travel recommendations visit these examples from the [University of Bern](https://klima.unibe.ch/abatement/environmental_tip/tip_2_travel/index_eng.html), [University of Lund](https://www.lucsus.lu.se/sites/lucsus.lu.se/files/lucsus_travel_policy.pdf).
- Select trips with lower carbon emissions. When booking travel through Navan Tripactions you can view the total CO2 footprint for at the checkout screen.
- If you organize an in-person meeting, aim for a location that allows as many people as possible to travel in a sustainable way.
- Carbon offsets offered by airlines have dubious value, so aim to avoid air travel where it makes sense.

#### Global Travel and Expense Policy: Domain Name Registration and Maintenance Policy

Source: https://handbook.gitlab.com/handbook/finance/expenses/

##### Global Travel and Expense Policy: Scope and Purpose

Source: https://handbook.gitlab.com/handbook/finance/expenses/

This policy applies to all GitLab team members registering, or maintaining a registration for, GitLab-related Domain Names, including GitLab-related Domain Names registered or used for sandbox or testing purposes.

Domain names are key assets in GitLab's intellectual property portfolio. Centralizing the registration and maintenance of domain names under the Infrastructure Shared Services group using GitLab's approved domain name registrar helps us track and protect these valuable assets. Please refer to the [Domain Names and DNS Records Handbook Page](https://handbook.gitlab.com/handbook/company/infrastructure-standards/realms/sandbox/#domain-names).

**"GitLab-related Domain Names"** when used in this policy means any domain name:

- registered or used for any purpose related to a team member's role at GitLab;
- containing the GitLab trademark (GITLAB) or one of its derivatives (like, amongst other things, git, glab, gtlb, gl); and/or
containing any GitLab key messaging term (like, amongst other things, DevOps, DevOps platform, all remote).

##### Global Travel and Expense Policy: Registration of new GitLab-related Domain Names

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- All GitLab-related Domain Names must be registered using the process outlined in the [dns-domain-purchase-request issue template](https://gitlab.com/gitlab-com/business-technology/engineering/infrastructure/issue-tracker/-/issues/new?issuable_template=dns_domain_purchase_request) maintained by IT Operations.
- Expense reports submitted by team members for expenses incurred on or after `2022-03-01` in registering new GitLab-related Domain Names will be rejected.

##### Global Travel and Expense Policy: Transfer of existing GitLab-related Domain Names

Source: https://handbook.gitlab.com/handbook/finance/expenses/

- All GitLab-related Domain Names currently registered in the name of team members, or registered with unapproved registrars, should be transferred to GitLab using the process outlined in the [dns-domain-transfer-request issue template](https://gitlab.com/gitlab-com/business-technology/engineering/infrastructure/issue-tracker/-/issues/new?issuable_template=dns_domain_transfer_request) as soon as possible.
- Expense reports submitted by team members for expenses incurred on or after `2022-08-01` in maintaining registrations of GitLab-related Domain Names in the name of team members, or with unapproved registrars, will be rejected.

#### Global Travel and Expense Policy: Team Member Expense Temporary Advances

Source: https://handbook.gitlab.com/handbook/finance/expenses/

This relates To Laptop Advances only - If more information is required please email the AP team on AP@gitlab.com

#### Global Travel and Expense Policy: Expense Reimbursement for Terminated Team Members

Source: https://handbook.gitlab.com/handbook/finance/expenses/

If a team member whom you manage has left GitLab and comes to you with final expenses that are valid for reimbursement, please verify that they were not already processed in Navan and then contact Accounts Payable. You must submit valid receipts and a completed copy of the [Expense Reimbursement template](https://docs.google.com/spreadsheets/d/1TiSbp1C3-7WERqDanfBKTxdm5VevQ5QDOAiI_GaizBg/edit#gid=1450348181) along with your approval. Please note that we may also ask the terminated team member to provide valid banking details in order to process the payment to them. AP will do their best to process and pay the reimbursement to the individual within 1 week.
