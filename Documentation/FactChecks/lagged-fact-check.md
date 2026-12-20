### Lagged Fact Check

- Audit Date: 2026-12-20
- Target Input: `Checklists/English/Platforms/lagged.md`
- Context Scope: Unity WebGL game published on Lagged; 50 claims behind 32 sourced lines, from 6 official pages read on 2026-12-19; 1 rows count 0.8 in the score because they rest on Unity compatibility through a plugin or bridge, a `Tier 3` source, or a page behind a sign-in
- Confidence Score: 100/100 (High Confidence)
- Step Status: Remediation Applied

### Claim Verification Ledger

| ID | Claim | Verdict | Model / ID Match | Trust Tier | Evidence and Source |
| --- | --- | --- | --- | --- | --- |
| `C1` | Developers earn a 50% revenue share through Google AdSense. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer dashboard home](https://lagged.dev/), section "Expand Reach & Earn": The landing page offers developers a 50 percent revenue share paid through Google AdSense and a reach of 20 million web players. |
| `C2` | Lagged is an official Google AdSense partner; reporting and payments come from Google. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer dashboard home](https://lagged.dev/), section "Google Adsense": The landing page calls Lagged an official AdSense partner and says reporting and payouts come from Google itself. |
| `C3` | A developer account is created before using the SDK. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Create Your Account": The Unity SDK page tells developers to create their account before they use the SDK; the account supplies the developer ID the prefab needs. |
| `C5` | An invite code request includes a link to the game portfolio, with original, high-quality games. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer support](https://lagged.dev/support), section "Support": The support page tells invite-code requesters to link their game portfolio and to make sure the linked games are original and of high quality. |
| `C6` | The Unity package is imported, and Lagged-plugin.unitypackage is confirmed as added too. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Download Unity Package": The Unity SDK page instructs importing the Unity package and confirming that Lagged-plugin.unitypackage was imported along with it. |
| `C7` | Older Unity versions may not install all packages automatically; Lagged-plugin.unitypackage may need manual import. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Important": Under an Important note the page says some older Unity versions do not install every package, so Lagged-plugin.unitypackage sometimes has to be added by hand. |
| `C8` | The LaggedAPIUnity prefab is placed in the scene with the developer `DEV_ID` and `PUBLISHER_ID` filled in. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Download Unity Package": The page says to drag the LaggedAPIUnity prefab into the scene and replace the `DEV_ID` and `PUBLISHER_ID` values with the developer's own IDs. |
| `C9` | Interstitial ads are required in Unity games, triggered with LaggedAPIUnity.Instance.ShowAd(). | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Ads `*required`": The Unity section titled Ads `*required` says to call LaggedAPIUnity.Instance.ShowAd() to trigger an ad. |
| `C10` | Game and music pause during an ad using the OnPauseGame and OnResumeGame events. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Ads `*required`": In the required ads section the Unity page says to use the OnPauseGame and OnResumeGame events to pause and resume game and music. |
| `C11` | The SDK handles the ad cooldown itself. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Ads `*required`": The Unity ads section states the SDK itself manages the cooldown between ads. |
| `C12` | In dev mode, ads show on every call for testing. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Ads `*required`": The Unity ads section states that in dev mode an ad shows on every call so integration can be tested. |
| `C13` | Interstitial ads are called at natural game breaks, such as before or after a level. | `Verified` | `Verified Compatible` | `Tier 1` | [Lagged SDK, JavaScript](https://lagged.dev/sdk), section "Interstitial Ads `*required`": Unity WebGL compatibility: The JavaScript SDK page, under required interstitials, says to show ads at natural breaks such as before or after a level; the Unity plugin wraps the same required ad call, so the placement rule applies to Unity WebGL. |
| `C14` | Rewarded ads are recommended. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Reward Ads `*recommended`": The Unity page labels the rewarded ads section as recommended. |
| `C15` | Games using rewarded ads earn 3x more on average. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Increase Revenue": The page states games that use rewarded ads earn three times more on average. |
| `C16` | Rewarded ad buttons stay hidden until an ad is available. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Increase Revenue": Within the rewarded ads flow the page says to check availability first and keep reward buttons hidden until an ad is available. |
| `C17` | Reward availability is checked with LaggedAPIUnity.Instance.CheckRewardAd(); onRewardAdReady fires when an ad is available. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Increase Revenue": The page says to call LaggedAPIUnity.Instance.CheckRewardAd(); when an ad is available onRewardAdReady fires and a button may be shown. |
| `C18` | The rewarded ad plays on button click with LaggedAPIUnity.Instance.PlayRewardAd(). | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Increase Revenue": The page says to call LaggedAPIUnity.Instance.PlayRewardAd() from the button click to play the rewarded ad. |
| `C19` | The reward is given on onRewardAdSuccess; onRewardAdFailure reports a failed rewarded ad. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Increase Revenue": The page says onRewardAdSuccess is where the reward is granted and onRewardAdFailure signals a failed rewarded ad. |
| `C20` | The reward button is removed after both the success and failure events. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Increase Revenue": The page tells developers to make sure the reward button is removed after both the success and the failure event. |
| `C21` | Achievements and high scores are added during game upload and increase plays, revenue and visibility. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Increase Engagement & Visibility": The page says achievements and high scores can be added at upload and that they raise plays, revenue and visibility on Lagged; the wording is optional, not mandatory. |
| `C22` | Achievements are saved with LaggedAPIUnity.Instance.SaveAchievement(awardID) using IDs provided at game upload. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Achievements": The page gives LaggedAPIUnity.Instance.SaveAchievement(awardID) and says to use the achievement IDs issued during game upload. |
| `C23` | High scores are saved with LaggedAPIUnity.Instance.CallHighScore(score, boardID); score is a positive whole number and boardID comes from game upload. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "High Scores": The page gives LaggedAPIUnity.Instance.CallHighScore(score, boardID), requires a positive non-decimal integer score, and says boardID comes from game upload. |
| `C24` | Developers and publishers comply with Google's publisher guidelines. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Developer and/or publisher is obligated to comply with Google's guidlines for publishers": The terms state developers and publishers are obligated to follow Google's publisher guidelines and link two AdSense policy pages. |
| `C25` | Except for rewarded inventory, the game never asks players to click or view ads or rewards them for doing so. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Deceptive implementation methods to obtain clicks or views": The terms forbid asking users to click or view ads, or paying them to do so, with rewarded inventory as the only exception. |
| `C26` | Artificially inflating ad revenue leads to ad removal from the game and account suspension. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Deceptive implementation methods to obtain clicks or views": The terms say any attempt to inflate ad revenue automatically removes the game from banner delivery and suspends the account, with repeat cases reported to authorities. |
| `C27` | No content that sexually exploits or endangers children. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Child sexual abuse and exploitation": The terms disallow content that sexually exploits or abuses children or otherwise endangers them, including grooming, sextortion, sexualization and trafficking. |
| `C28` | No content that incites hatred or discrimination against a group. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Dangerous or derogatory content": The terms disallow content inciting hatred, discrimination or disparagement of people based on race, religion, disability, gender and other protected traits. |
| `C29` | No content that harasses, intimidates or bullies. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Dangerous or derogatory content": The terms disallow content that harasses, intimidates or bullies a person or group. |
| `C30` | No content that threatens or advocates physical or mental harm to oneself or others. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Dangerous or derogatory content": The terms disallow content that threatens or advocates physical or mental harm to oneself or others, including self-harm and violence promotion. |
| `C31` | No content that misrepresents the publisher, the content creator or the content itself. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Misleading representation": The terms disallow content that misrepresents or conceals facts about the publisher, the creator, the purpose or the content itself. |
| `C32` | No false implied affiliation with or endorsement by another person, organization, product or service. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Misleading representation": The terms disallow content falsely implying affiliation with or endorsement by another person, organization, product or service. |
| `C33` | No false claims that undermine trust in elections, harmful health claims, or claims contradicting climate science consensus. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Unreliable and harmful claims": The terms disallow demonstrably false claims undermining elections, harmful health claims contradicting scientific consensus, and claims contradicting climate science consensus. |
| `C34` | The game never tries to steal personal information or trick users into sharing it. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Deceptive practices": The terms disallow attempts to steal personal information or trick users into sharing it, such as phishing. |
| `C35` | All content is child friendly. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Child friendly content": The terms state all content must be child friendly and list the rules that follow. |
| `C36` | No adult themes. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Child friendly content": The child friendly list bans adult themes. |
| `C37` | No animal cruelty. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Child friendly content": The child friendly list bans animal cruelty. |
| `C38` | No sexually explicit content. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Child friendly content": The child friendly list bans sexually explicit content. |
| `C39` | No copyright infringement; Lagged responds to DMCA-compliant notices. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Intellectual property abuse": The terms disallow copyright-infringing content and say Lagged acts on infringement notices that comply with the DMCA. |
| `C40` | No sale or promotion of counterfeit products. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Intellectual property abuse": The terms disallow content that sells or promotes counterfeit goods bearing another brand's mark. |
| `C41` | The game follows the full Google Publisher Policies. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Intellectual property abuse": The terms point to the Google Publisher Policies as the full set of policies a game must follow. |
| `C42` | Lagged and its affiliates may host, promote, market and embed uploaded game files, names and images. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Right to Host, Embed and Market": The terms grant DAB 3 Games LLC, Lagged.com and affiliates permission to host, promote, market, embed and use uploaded game files, names and images. |
| `C43` | Creating an account or submitting a game to lagged.dev, lagged.app or lagged.com accepts the developer terms. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Terms": The named section states this rule; the claim paraphrases it. |
| `C45` | No content that appears family friendly but carries adult themes, sex, violence or unsuitable use of children's characters. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Child friendly content": Under a heading stating all content must be child friendly, the terms exclude content made to look suitable for families that carries adult themes such as sex, violence, or unsuitable depictions of children or children's characters. |
| `C46` | No content that entices users to engage under false or unclear pretenses. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Misrepresentative content > Deceptive practices": The terms list luring users into engaging with content under false or unclear pretenses among deceptive practices that Lagged does not allow. |
| `C47` | No promotion of content, products or services with false or deceptive claims. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Misrepresentative content > Deceptive practices": The terms forbid promoting content, products or services with false, dishonest or deceptive claims, citing get-rich-quick schemes as an example. |
| `C48` | No content that exploits others through extortion. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Dangerous or derogatory content": The terms do not allow content that exploits others through extortion, with exploitative removals, revenge porn and blackmail as examples. |
| `C49` | No manipulated media that deceives users about politics, social issues or public concerns. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer and publisher terms](https://lagged.dev/terms), section "Misrepresentative content > Manipulated media": The terms do not allow content that misleads users with manipulated media about politics, social issues or matters of public concern. |
| `C51` | The signup form asks for the developer's AdSense publisher ID. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer signup](https://lagged.dev/signup), section "Create Account": The developer signup form includes an AdSense Publisher ID field next to name, email, password and invite code. |
| `C52` | After onRewardAdSuccess or onRewardAdFailure, remove the reward button; the game can then call CheckRewardAd again for the next rewarded ad. | `Verified` | `Exact Match` | `Tier 1` | [Lagged SDK, Unity](https://lagged.dev/sdk/3), section "Reward Ads (recommended) - Increase Revenue": In the Unity reward ads section, marked recommended, the page says to remove the reward button after both onRewardAdSuccess and onRewardAdFailure and that checking for another reward ad can start afterwards. |
| `C53` | The signup form has an invite code field; to obtain the code, developers email Lagged with their games. | `Verified` | `Exact Match` | `Tier 1` | [Lagged developer signup](https://lagged.dev/signup), section "Create Account": The developer signup form includes an Invite Code field, with a note that developers email Lagged their games to receive the code. |

### Checklist Mapping

| Item | Claims |
| --- | --- |
| `A1` | `C6`, `C7` |
| `A2` | `C8` |
| `B1` | `C9`, `C11`, `C12` |
| `B2` | `C13` |
| `B3` | `C14` |
| `B4` | `C16`, `C17` |
| `B5` | `C18` |
| `B6` | `C19` |
| `B7` | `C20`, `C52` |
| `B8` | `C25`, `C26` |
| `C1` | `C10` |
| `D1` | `C21` |
| `D2` | `C22` |
| `D3` | `C23` |
| `E1` | `C24`, `C41` |
| `E2` | `C35`, `C36`, `C37`, `C38` |
| `E3` | `C45` |
| `E4` | `C27` |
| `E5` | `C28`, `C29`, `C30`, `C48` |
| `E6` | `C31`, `C32` |
| `E7` | `C46`, `C47` |
| `E8` | `C34` |
| `E9` | `C33` |
| `E10` | `C49` |
| `E11` | `C39`, `C40` |
| `F1` | `C3` |
| `F2` | `C5`, `C53` |
| Fact 1 | `C1`, `C2` |
| Fact 2 | `C51` |
| Fact 3 | `C43` |
| Fact 4 | `C42` |
| Fact 5 | `C15` |

### Manual Download Queue

None.

### Proposed Source Refinements

1. Applied: 2 rows replace research claims that a verifier corrected and another verifier confirmed; the checklist uses the corrected wording: `C52` (was `C50`), `C53` (was `C4`).
2. Applied: 7 rows are rules that the research missed; a verifier added them from the page and another verifier confirmed them: `C45`, `C46`, `C47`, `C48`, `C49`, `C51`, `C52`.
3. Applied: 1 rows name the section without a summary, because the research summary followed the wording of the page too closely: `C43`.
