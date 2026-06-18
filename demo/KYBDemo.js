import IdAnalyzer from "../index.js"
let {KYB, APIError, InvalidArgumentException} = IdAnalyzer
import fs from "node:fs/promises"

try {
    let k = new KYB('GuH1YYus7ylJdWBDdhAiuSYXaAmQHZi3')
    k.throwApiException(true)

    // Verify a business from its registration/incorporation document: extract
    // details, check official company registries, screen against sanctions/PEP,
    // and return directors/owners to verify.
    let resp = await k.verify("registration.jpg")
    await fs.writeFile("./kybVerify.json", JSON.stringify(resp))

    // Or verify from known business details.
    let resp2 = await k.verify("", "ACME CORPORATION", "", "12345678", "", "", "US")
    await fs.writeFile("./kybVerifyDetails.json", JSON.stringify(resp2))
} catch (e) {
    if (e instanceof InvalidArgumentException) {
        console.log("InvalidArgumentException => ", e.message)
    } else if (e instanceof APIError) {
        console.log("APIError => ", e.code, e.msg)
    } else {
        console.log("unknown error => ", e.message)
    }
}
