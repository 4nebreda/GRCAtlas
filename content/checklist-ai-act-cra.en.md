# AI Act and CRA checklist

For small businesses and engineering teams that use AI or sell digital products in the EU. Reviewed on 1 January 2027.

> **Beware of older guides.** Regulation (EU) 2026/1744 postponed the high-risk AI obligations, but not everything: the prohibitions, the transparency rules and CRA reporting **already apply**.

## 1. Are you affected?

| | AI Act | CRA |
|---|---|---|
| **You are if…** | You develop or sell an AI system under your own brand (**provider**), or you use one in your professional activity (**deployer**). | You make, import or distribute **hardware or software** that connects to a device or a network. |
| **Keep in mind** | Using third-party AI, such as a chatbot, also creates obligations. | Standalone SaaS is not covered on its own. The cloud back end your product depends on is. |

## 2. Timeline

| From | Law | What applies |
|---|---|---|
| ✔ 2 Feb 2025 | AI Act | Prohibited practices (Art. 5) and AI literacy (Art. 4) |
| ✔ 2 Aug 2025 | AI Act | General-purpose AI models (Ch. V) |
| ✔ 2 Aug 2026 | AI Act | Transparency: chatbots, synthetic content, deep fakes (Art. 50) |
| ✔ 11 Sep 2026 | CRA | Reporting actively exploited vulnerabilities and severe incidents (Art. 14), **including for products already sold** (Art. 69(3)) |
| ✔ 2 Dec 2026 | AI Act | New prohibitions on non-consensual intimate imagery and child sexual abuse material. Deadline to mark synthetic content for systems placed on the market before 2 Aug 2026 (Art. 111(4)) |
| **2 Dec 2027** | AI Act | High-risk, Annex III: employment, credit, education, biometrics… |
| **11 Dec 2027** | CRA | Everything else: essential requirements, documentation, CE marking |
| **2 Aug 2028** | AI Act | High-risk AI in Annex I products: lifts, medical devices… |

✔ = already applies

## 3. AI Act: what to check

**Every company that uses or sells AI**

- [ ] We keep an inventory of AI systems: what they do, who provides them and who uses them.
- [ ] None of them is a prohibited practice, such as inferring emotions at work (Art. 5).
- [ ] We train the people who use AI, according to their role (Art. 4).
- [ ] If we publish deep fakes, or AI-generated texts of public interest without human review, we say so (Art. 50(4)).

**If you are also a provider**

- [ ] Users know they are interacting with an AI, unless it is obvious (Art. 50(1)).
- [ ] Synthetic content carries a machine-readable mark (Art. 50(2)).
- [ ] We have checked whether the system will be high-risk from 2 Dec 2027. If it is listed in Annex III but we believe it is not high-risk, we have documented why (Art. 6(4)) and registered it (Art. 49(2)).

**If you use high-risk AI** (for example, to screen CVs), before 2 Dec 2027

- [ ] A trained person with the authority to act oversees it (Art. 26(2)).
- [ ] We keep the logs for at least 6 months (Art. 26(6)).
- [ ] We inform staff and their representatives before using it at work (Art. 26(7)).

## 4. CRA: what manufacturers should check

**Already mandatory**

- [ ] We detect and escalate actively exploited vulnerabilities and severe incidents.
- [ ] We know how to report through ENISA's single platform: **early warning in 24 h**, **notification in 72 h** and a **final report** (14 days after a fix is available for vulnerabilities; 1 month after the notification for incidents).

**Before 11 Dec 2027**

- [ ] A documented cybersecurity risk assessment for each product (Art. 13(2) and (3)).
- [ ] A machine-readable SBOM covering at least top-level dependencies (Annex I, Part II).
- [ ] A coordinated vulnerability disclosure policy and a contact address for reports.
- [ ] Secure default configuration and free security updates.
- [ ] A defined support period: at least 5 years, unless the product is used for less time (Art. 13(8)).
- [ ] A chosen conformity route: self-assessment or third party, depending on Annexes III and IV (Art. 32).
- [ ] Technical documentation, EU declaration of conformity and CE marking (Art. 13(12)).

## 5. Your first five steps

1. Make two lists: AI systems you use or sell, and digital products you make.
2. Write down your role for each: provider, deployer, manufacturer, importer or distributor.
3. Start with what already applies: prohibitions, training, transparency and reporting.
4. Appoint someone responsible and rehearse a 24-hour notification.
5. Generate the SBOM of your main product and plan for the December 2027 deadlines.

**Maximum fines.** AI Act: €35M or 7% of worldwide turnover for prohibited practices; €15M or 3% for other obligations. For SMEs, the **lower** figure applies (Art. 99). CRA: €15M or 2.5%, whichever is higher (Art. 64); micro and small enterprises are not fined for missing the 24 h deadline.

## Official sources

- AI Act, Regulation (EU) 2024/1689, consolidated text of 27 July 2026: [eur-lex.europa.eu](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02024R1689-20260727)
- AI Act amendment, Regulation (EU) 2026/1744: [eur-lex.europa.eu/eli/reg/2026/1744/oj](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)
- CRA, Regulation (EU) 2024/2847: [eur-lex.europa.eu/eli/reg/2024/2847/oj](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng)
- CRA reporting, European Commission: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)

*Informational summary, not exhaustive. This is not legal advice: check the official text or ask a professional before you decide.*

**GRC Atlas** · Free interactive GRC map: [4nebreda.github.io/GRCAtlas](https://4nebreda.github.io/GRCAtlas/)
