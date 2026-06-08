# persistence

A simple, reactive, and framework-agnostic persistence library for client-side applications. It provides a unified API for storing and retrieving data across various storage mechanisms, such as localStorage, sessionStorage, and IndexedDB.

```ts
import { storage } from "@iiink/persistence/storage";

storage.local.key = "value";
storage.session.key = "value";
storage.db.key = "value";

import { createStorage } from "@iiink/persistence/storage/factory";

const storage = createStorage("my:scope");

storage.local.key = "value";
storage.session.key = "value";
storage.db.key = "value";

localStorage.getItem("my:scope:key"); // 'value'
sessionStorage.getItem("my:scope:key"); // 'value'
indexedDB.getItem("my:scope:key"); // 'value'
```
