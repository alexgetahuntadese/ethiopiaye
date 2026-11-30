// Downloadable local fixtures, not official Fayda SDKs.
export const SNIPPETS: Record<string, { extension: string; code: string }> = {
  Python: { extension: 'py', code: `# FaydaLink · local sandbox fixture, NOT an official SDK.
# Run: python3 faydalink-sandbox.py
# No network calls or real identity data.
import uuid

TEST_IDS = {"1000-0000-0001": "1990-01-15"}
cache = {}

def verify(id_number, date_of_birth, idempotency_key):
    if idempotency_key in cache:
        return cache[idempotency_key]
    result = {"status": 200 if id_number in TEST_IDS else 404,
              "match": TEST_IDS.get(id_number) == date_of_birth,
              "environment": "local-fictional"}
    cache[idempotency_key] = result
    return result

key = str(uuid.uuid4())
print(verify("1000-0000-0001", "1990-01-15", key))
print(verify("1000-0000-0001", "1990-01-15", key))
# Production requires approved enterprise credentials, consent,
# mTLS, 5-second timeouts and a documented retention policy.` },
  Node: { extension: 'mjs', code: `// FaydaLink · local sandbox fixture, NOT an official SDK.
// Run: node faydalink-sandbox.mjs
// No network calls or real identity data.
const testIds = new Map([["1000-0000-0001", "1990-01-15"]]);
const cache = new Map();

function verify({ idNumber, dateOfBirth, idempotencyKey }) {
  if (cache.has(idempotencyKey)) return cache.get(idempotencyKey);
  const result = {
    status: testIds.has(idNumber) ? 200 : 404,
    match: testIds.get(idNumber) === dateOfBirth,
    environment: "local-fictional",
  };
  cache.set(idempotencyKey, result);
  return result;
}

const request = { idNumber: "1000-0000-0001",
  dateOfBirth: "1990-01-15", idempotencyKey: crypto.randomUUID() };
console.log(verify(request));
console.log(verify(request));
// Production requires approved credentials, consent, mTLS,
// 5-second timeouts and a documented retention policy.` },
  Java: { extension: 'java', code: `// FaydaLink · local sandbox fixture, NOT an official SDK.
// Run: java FaydaLinkSandbox.java (Java 11+)
// No network calls or real identity data.
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

class FaydaLinkSandbox {
  static final Map<String, String> cache = new HashMap<>();
  static String verify(String id, String dob, String key) {
    if (cache.containsKey(key)) return cache.get(key);
    boolean found = "1000-0000-0001".equals(id);
    boolean match = found && "1990-01-15".equals(dob);
    String result = "status=" + (found ? 200 : 404)
      + ", match=" + match + ", environment=local-fictional";
    cache.put(key, result);
    return result;
  }
  public static void main(String[] args) {
    String key = UUID.randomUUID().toString();
    System.out.println(verify("1000-0000-0001", "1990-01-15", key));
    System.out.println(verify("1000-0000-0001", "1990-01-15", key));
  }
}
// Production requires enterprise credentials, consent, mTLS,
// 5-second timeouts and a documented retention policy.` },
};
