import IdAnalyzer from "../index.js"
let {KYB, APIError, InvalidArgumentException} = IdAnalyzer
import fs from "node:fs/promises"

try {
    let k = new KYB('GuH1YYus7ylJdWBDdhAiuSYXaAmQHZi3')
    k.throwApiException(true)

    // Verify a business from its registration/incorporation document. A
    // document is required; an optional profile selects the KYC profile. The
    // service extracts details, checks official company registries, screens
    // against sanctions/PEP, and returns directors/owners to verify.
    let resp = await k.verify("registration.jpg")
    await fs.writeFile("./kybVerify.json", JSON.stringify(resp))

    // Optionally pass a profile as the second argument.
    let resp2 = await k.verify("registration.jpg", "security_medium")
    await fs.writeFile("./kybVerifyProfile.json", JSON.stringify(resp2))
} catch (e) {
    if (e instanceof InvalidArgumentException) {
        console.log("InvalidArgumentException => ", e.message)
    } else if (e instanceof APIError) {
        console.log("APIError => ", e.code, e.msg)
    } else {
        console.log("unknown error => ", e.message)
    }
}
