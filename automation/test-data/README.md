# External Test Data

Each selected feature has its own JSON file. Populate each `cases` array with at least 12 real test-data records and load them through `utils/load-test-data.js`.

Suggested record shape (adapt it to the feature):

```json
{
  "id": "A-01",
  "title": "Descriptive scenario name",
  "type": "positive",
  "input": { "field": "value" },
  "expected": { "message": "Expected user-visible result" }
}
```

This is a shape example only, not a real EShop test case. Avoid passwords, tokens or personal information in committed test data.
