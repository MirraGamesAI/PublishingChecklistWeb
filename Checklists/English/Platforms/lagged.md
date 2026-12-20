### Lagged Checklist

Requirements of Lagged for a Unity WebGL game; the platform publishes only part of its rules, so confirm the rest with Lagged. Use it together with the common checklist.

Checked on 2026-12-19.

### A. SDK integration

- [ ] A1. `Required` The Lagged Unity package is imported, and `Lagged-plugin.unitypackage` is confirmed as added too. [1]
  - Note: some older Unity versions do not install all packages automatically; `Lagged-plugin.unitypackage` may need a manual import.
- [ ] A2. `Required` The `LaggedAPIUnity` prefab is in the scene with your own `DEV_ID` and `PUBLISHER_ID` values filled in. [1]

### B. Ads

- [ ] B1. `Required` The game shows interstitial ads with `LaggedAPIUnity.Instance.ShowAd()`. [1]
  - Note: the SDK handles the ad cooldown itself, and in dev mode an ad shows on every call for testing.
- [ ] B2. `Required` Interstitial ads are called at natural game breaks, such as before or after a level. [2]
- [ ] B3. `Recommended` The game offers rewarded ads. [1]
- [ ] B4. `Required` Rewarded ad buttons stay hidden until `LaggedAPIUnity.Instance.CheckRewardAd()` leads to `onRewardAdReady`, which fires when an ad is available. [1]
- [ ] B5. `Required` The rewarded ad plays on a button click with `LaggedAPIUnity.Instance.PlayRewardAd()`. [1]
- [ ] B6. `Required` The reward is given on `onRewardAdSuccess`; `onRewardAdFailure` reports a failed rewarded ad. [1]
- [ ] B7. `Required` The reward button is removed after `onRewardAdSuccess` and after `onRewardAdFailure`. [1]
  - Note: the game can then call `CheckRewardAd` again for the next rewarded ad.
- [ ] B8. `Required` Apart from rewarded ads, the game never asks players to click or view ads and never rewards them for doing so. [3]
  - Note: artificially inflating ad revenue leads to ad removal from the game and account suspension.

### C. Audio and pause

- [ ] C1. `Required` The game and its music pause during an ad through the `OnPauseGame` and `OnResumeGame` events. [1]

### D. Social features

- [ ] D1. `Recommended` Achievements and high scores are added during game upload. [1]
- [ ] D2. `Required` Achievements are saved with `LaggedAPIUnity.Instance.SaveAchievement(awardID)`, using IDs provided at game upload. [1]
- [ ] D3. `Required` High scores are saved with `LaggedAPIUnity.Instance.CallHighScore(score, boardID)`; `score` is a positive whole number and `boardID` comes from game upload. [1]

### E. Content

- [ ] E1. `Required` The developer and the game follow Google's publisher guidelines and the full Google Publisher Policies. [3]
- [ ] E2. `Required` All content is child friendly, with no adult themes, no sexually explicit content and no animal cruelty. [3]
- [ ] E3. `Required` No content appears family friendly while carrying adult themes, sex, violence or unsuitable use of children's characters. [3]
- [ ] E4. `Required` No content sexually exploits or endangers children. [3]
- [ ] E5. `Required` No content incites hatred or discrimination against a group, harasses, intimidates or bullies, threatens or advocates physical or mental harm, or exploits others through extortion. [3]
- [ ] E6. `Required` No content misrepresents the publisher, the creator or the content, or falsely implies affiliation with or endorsement by another person, organization, product or service. [3]
- [ ] E7. `Required` No content entices users under false or unclear pretenses or promotes content, products or services with false or deceptive claims. [3]
- [ ] E8. `Required` The game never tries to steal personal information or trick users into sharing it. [3]
- [ ] E9. `Required` No false claims undermine trust in elections, no harmful health claims appear, and no claims contradict the climate science consensus. [3]
- [ ] E10. `Required` No manipulated media deceives users about politics, social issues or public concerns. [3]
- [ ] E11. `Required` The game infringes no copyright and does not sell or promote counterfeit products. [3]
  - Note: Lagged responds to DMCA-compliant notices.

### F. Submission and review

- [ ] F1. `Required` A Lagged developer account is created before the SDK is used. [1]
- [ ] F2. `Required` An invite code request links to the developer's game portfolio, with original, high-quality games. [4]
  - Note: the signup form has an invite code field; developers email Lagged with their games to request the code. [5]

### Good to know

- Developers earn a 50% revenue share through Google AdSense; Lagged is an official AdSense partner, and reporting and payments come from Google. [6]
- The signup form asks for the developer's AdSense publisher ID. [5]
- Creating an account or submitting a game to lagged.dev, lagged.app or lagged.com accepts the developer terms. [3]
- Lagged and its affiliates may host, promote, market and embed uploaded game files, names and images. [3]
- Games using rewarded ads earn 3x more on average. [1]

### Not documented

- Build size limits.
- Game upload rules.
- Store asset specifications.
- Review process and review time.
- Payout schedule.
- In-app purchases.
- Save data rules.
- Localization and supported languages.
- Supported devices and screen orientation.

### Sources

1. [Lagged SDK, Unity](https://lagged.dev/sdk/3)
2. [Lagged SDK, JavaScript](https://lagged.dev/sdk)
3. [Lagged developer and publisher terms](https://lagged.dev/terms)
4. [Lagged developer support](https://lagged.dev/support)
5. [Lagged developer signup](https://lagged.dev/signup)
6. [Lagged developer dashboard home](https://lagged.dev/)
