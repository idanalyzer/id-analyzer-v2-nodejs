/**
 * ID Analyzer API v2 Node.js SDK entry point.
 *
 * Re-exports every public class and helper from the SDK as a single namespace
 * object: `Profile`, `Biometric`, `Contract`, `Scanner`, `Transaction`,
 * `Docupass`, `AML`, `KYB`, `ProfileAPI`, `Webhook`, `Account`, `SetEndpoint`,
 * `APIError` and `InvalidArgumentException`.
 *
 * @module idanalyzer2
 */
import * as IdAnalyzer from './lib/idanalyzer.js'

export default IdAnalyzer
