# MongoDB Learning Notes
git rm -r --cached .


## Introduction to MongoDB

MongoDB is a NoSQL database that stores data in a document format instead of traditional rows and columns.

It is flexible because documents in the same collection do not necessarily need to have exactly the same fields.

MongoDB uses BSON (Binary JSON) to store documents internally.

### SQL vs MongoDB

| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary Key | `_id` |
| JOIN | `$lookup` |

### Example

In SQL, we might store employee information like this:

| id | name | age | department |
|---|---|---|---|
| 1 | Arun | 23 | IT |
| 2 | Kumar | 25 | HR |

In MongoDB, the same information is stored as documents:

```javascript
{
    _id: 1,
    name: "Arun",
    age: 23,
    department: "IT"
}
```

```javascript
{
    _id: 2,
    name: "Kumar",
    age: 25,
    department: "HR"
}
```

## How MongoDB Works

MongoDB has different components that work together to process database operations.

The main components are:

- Application
- MongoDB Server (`mongod`)
- Query Processing
- Storage Engine
- WiredTiger
- RAM and Disk Storage

### MongoDB architecture

```text
Application / Node.js / mongosh
              |
              v
        MongoDB Server
             mongod
              |
              v
       Query Processing
              |
              v
        Query Planner
              |
              v
        Storage Engine
              |
              v
          WiredTiger
              |
         +----+----+
         |         |
         v         v
        RAM       Disk
       Cache    Storage
         |         |
         +----+----+
              |
              v
        Stored Database
```

### What happens when we insert a document?

For example:

```javascript
db.users.insertOne({
    name: "Arun",
    age: 23
});
```

The process works like this:

- The application sends an insert request.
- MongoDB Server receives the request.
- MongoDB checks the document and processes the operation.
- WiredTiger manages the storage operation.
- Changes are handled through memory, journaling and disk persistence.
- The operation returns a result to the application.

### Important MongoDB components

**mongod**

This is the actual MongoDB database server process. It handles client requests and manages database operations.

**mongosh**

This is the MongoDB Shell. We use it to execute MongoDB commands.

**MongoDB Compass**

This is the graphical interface used to view and manage databases, collections and documents.

**WiredTiger**

This is the default storage engine used by MongoDB. It manages how documents and indexes are stored and accessed.

## BSON – Binary JSON

BSON stands for Binary JSON.

MongoDB uses BSON to represent documents internally.

It is similar to JSON, but it supports additional data types.

### Example

```javascript
{
    name: "Arun",
    age: 23,
    salary: 35000,
    is_active: true,
    created_at: new Date()
}
```

### Common BSON data types

| Type | Example |
|---|---|
| String | `"Arun"` |
| Int32 | `NumberInt(23)` |
| Double | `35000.50` |
| Boolean | `true` |
| ObjectId | `ObjectId()` |
| Date | `new Date()` |
| Array | `[10, 20, 30]` |
| Object | `{ city: "Chennai" }` |
| Decimal128 | `NumberDecimal("25000.50")` |

### ObjectId

MongoDB automatically generates an `_id` field when we insert a document without specifying one.

Example:

```javascript
db.users.insertOne({
    name: "Arun",
    age: 23
});
```

MongoDB automatically generates something like:

```javascript
{
    _id: ObjectId("..."),
    name: "Arun",
    age: 23
}
```

The `_id` field uniquely identifies a document within its collection.

## MongoDB Database and Collection Management

### Show available databases

```javascript
show dbs
```

### Check the current database

```javascript
db
```

### Create or switch to a database

```javascript
use payment_details
```

MongoDB creates the database physically when data is first stored or a collection is created.

### Show collections

```javascript
show collections
```

### Create a collection

```javascript
db.createCollection("employees")
```

### Drop a collection

```javascript
db.employees.drop()
```

### Drop the current database

```javascript
db.dropDatabase()
```

## CRUD Operations

CRUD represents the four basic database operations.

- Create – Insert documents.
- Read – Retrieve documents.
- Update – Modify documents.
- Delete – Remove documents.

### Insert documents

Insert one document:

```javascript
db.users.insertOne({
    name: "Arun",
    age: 23,
    city: "Chennai"
});
```

Insert multiple documents:

```javascript
db.users.insertMany([
    {
        name: "Kumar",
        age: 25
    },
    {
        name: "Vicky",
        age: 24
    }
]);
```

### Read documents

Retrieve all documents:

```javascript
db.users.find()
```

Retrieve documents in readable format:

```javascript
db.users.find().pretty()
```

Find a particular document:

```javascript
db.users.findOne({
    name: "Arun"
})
```

### Update documents

Update one document:

```javascript
db.users.updateOne(
    { name: "Arun" },
    { $set: { age: 24 } }
)
```

Update multiple documents:

```javascript
db.users.updateMany(
    { city: "Chennai" },
    { $set: { status: "Active" } }
)
```

### Delete documents

Delete one document:

```javascript
db.users.deleteOne({
    name: "Arun"
})
```

Delete multiple documents:

```javascript
db.users.deleteMany({
    status: "Inactive"
})
```

## MongoDB Data Relationships

MongoDB supports relationships between documents.

We can use embedded documents or references depending on the requirement.

### Embedded documents

Related information can be stored inside the same document.

```javascript
{
    name: "Arun",
    address: {
        city: "Chennai",
        state: "Tamil Nadu"
    }
}
```

### Referenced documents

Instead of storing all information in one document, we can store references to documents in another collection.

For example:

**customers collection**

```javascript
{
    _id: 1,
    name: "Dinesh",
    city: "Chennai"
}
```

**accounts collection**

```javascript
{
    _id: 101,
    customer_id: 1,
    balance: 50000
}
```

Here, `customer_id` connects the account document with the customer document.

## Aggregation Framework

Aggregation is used to process documents and return calculated or transformed results.

It works through a sequence of stages called an aggregation pipeline.

### Aggregation pipeline

```text
Collection
    |
    v
  $match
    |
    v
  $group
    |
    v
  $sort
    |
    v
  Result
```

Each stage performs a particular operation.

### Important aggregation stages

| Stage | Purpose |
|---|---|
| `$match` | Filters documents |
| `$group` | Groups documents |
| `$project` | Selects or modifies fields |
| `$sort` | Sorts documents |
| `$limit` | Limits results |
| `$skip` | Skips documents |
| `$lookup` | Combines data from collections |
| `$unwind` | Deconstructs arrays |

### Understanding `$lookup`

In SQL, we use JOIN to combine data from different tables.

In MongoDB, we use `$lookup` to combine documents from different collections.

For example, we created two collections:

**customers**

```javascript
[
    {
        _id: 1,
        name: "Dinesh",
        city: "Chennai"
    },
    {
        _id: 2,
        name: "Kiran",
        city: "Cbe"
    }
]
```

**accounts**

```javascript
[
    {
        _id: 101,
        customer_id: 1,
        balance: 50000
    },
    {
        _id: 102,
        customer_id: 1,
        balance: 25000
    },
    {
        _id: 103,
        customer_id: 2,
        balance: 30000
    }
]
```

We used:

```javascript
db.customers.aggregate([
    {
        $lookup: {
            from: "accounts",
            localField: "_id",
            foreignField: "customer_id",
            as: "account_details"
        }
    }
])
```

### Understanding the fields

- `from` – Collection we want to connect.
- `localField` – Field from the current collection.
- `foreignField` – Matching field from the other collection.
- `as` – Name of the output array.

### Why do we start with customers?

We started the aggregation using:

```javascript
db.customers.aggregate([
```

Because customers is our main collection.

MongoDB takes each customer document and searches for matching account documents.

The matching account documents are added to the `account_details` array.

The result contains customer information along with their account details.

## MongoDB Capped Collections

A capped collection is a fixed-size collection.

It maintains documents in insertion order and automatically removes older documents when its storage limit is reached.

It is useful for:

- Application logs
- Temporary records
- Event tracking
- Recent activity information

### Create a capped collection

```javascript
db.createCollection("capped_test", {
    capped: true,
    size: 16384,
    max: 3
})
```

Here:

- `capped: true` enables capped collection behaviour.
- `size: 16384` specifies the maximum allocated size in bytes.
- `max: 3` specifies the maximum number of documents.

### Insert documents

```javascript
db.capped_test.insertMany([
    { user: "User A" },
    { user: "User B" },
    { user: "User C" }
])
```

Now insert another document:

```javascript
db.capped_test.insertOne({
    user: "User D"
})
```

When the maximum document count is reached, MongoDB automatically removes the oldest documents to make room.

This is why capped collections are useful for keeping recent log information.

## MongoDB Storage Engine

A storage engine controls how MongoDB stores, retrieves and manages data on disk and in memory.

MongoDB supports different storage engines, but WiredTiger is the default storage engine.

### What does WiredTiger do?

WiredTiger manages:

- Data storage
- Index storage
- Memory cache
- Compression
- Journaling
- Checkpoints
- Eviction
- Data recovery

We can check the storage engine using:

```javascript
db.serverStatus().storageEngine
```

Our output showed:

```javascript
{
    name: "wiredTiger",
    supportsCommittedReads: true,
    supportsSnapshotReadConcern: true,
    readOnly: false,
    persistent: true
}
```

This confirms that our MongoDB server is using WiredTiger.

## WiredTiger Architecture

WiredTiger uses memory and disk together to manage database operations.

```text
             MongoDB Server
                   |
                   v
               WiredTiger
                   |
          +--------+--------+
          |                 |
          v                 v
      Cache (RAM)       Disk Storage
          |                 |
          v                 v
     Read / Write       .wt files
          |
          v
     Dirty Pages
          |
          v
       Checkpoint
          |
          v
     Persistent Data
```

### WiredTiger Cache

WiredTiger uses an internal cache in RAM to improve database performance.

Instead of accessing the disk for every operation, MongoDB can work with data already available in memory.

For example, when an application frequently reads the same document, having its data in cache can reduce disk access.

### Dirty Pages

A dirty page is a page in memory that has been modified but whose latest changes have not yet been written to the relevant data files.

Example:

Suppose an account has a balance of ₹50,000.

```javascript
{
    _id: 101,
    balance: 50000
}
```

We update the balance:

```javascript
db.accounts.updateOne(
    { _id: 101 },
    { $set: { balance: 45000 } }
)
```

The modified data is handled in memory and by WiredTiger's persistence mechanisms.

A page containing modifications that have not yet been included in the data file is considered dirty.

### Eviction

WiredTiger cannot keep every database page in RAM forever.

When cache space is needed, WiredTiger uses eviction to remove suitable pages from memory.

- Clean pages can be discarded because their current contents are already available on disk.
- Dirty pages need to be written or reconciled before their memory can be safely reused.

Eviction helps WiredTiger manage memory efficiently.

## WiredTiger Journaling

Journaling helps MongoDB recover from unexpected crashes.

WiredTiger maintains a journal containing information about database changes.

This is important because a crash can happen before the latest changes are included in a checkpoint.

### How journaling works

```text
       Write Operation
              |
              v
         MongoDB Server
              |
              v
        WiredTiger
              |
         +----+----+
         |         |
         v         v
       Journal   Data Cache
         |
         v
      Disk Journal
```

The journal provides information that MongoDB can use during recovery.

If MongoDB crashes unexpectedly, it can replay the necessary journal records to recover changes that were not yet included in the latest checkpoint.

Journaling and checkpoints work together to provide durability and recovery.

## WiredTiger Checkpoint

A checkpoint is a consistent snapshot of the database data written to disk.

WiredTiger periodically creates checkpoints.

A checkpoint helps MongoDB recover without having to replay the entire history of database operations.

### Why do we need checkpoints?

Imagine a database containing thousands of documents.

Every time we update a document, the database has to manage the changes.

Instead of rebuilding the entire database after every restart, MongoDB periodically creates checkpoints.

A checkpoint provides a consistent recovery point.

### How checkpoint works

```text
       Database Operations
               |
               v
          WiredTiger
               |
               v
          Data Cache
               |
               v
         Dirty Pages
               |
               v
           Checkpoint
               |
               v
       Data Files on Disk
```

### Example

Suppose we have the following account:

```javascript
{
    _id: 101,
    balance: 50000
}
```

We update it:

```javascript
db.accounts.updateOne(
    { _id: 101 },
    { $set: { balance: 45000 } }
)
```

The database manages this change through its memory and journaling mechanisms.

Later, a checkpoint writes a consistent version of the data to disk.

If a crash occurs after that checkpoint, MongoDB can recover from the checkpoint and replay the required journal records.

### Checkpoint vs Journal

| Checkpoint | Journal |
|---|---|
| Creates a consistent data snapshot | Records database changes |
| Periodically writes data to data files | Records changes between checkpoints |
| Helps reduce recovery work | Helps recover recent changes |
| Works with data files | Uses journal files |

**Important:** A checkpoint does not mean MongoDB creates a completely new copy of the entire database every time. It updates the necessary storage structures to establish a consistent on-disk state.

## MongoDB Storage Statistics

We experimented with inserting multiple documents and observing storage growth.

We used:

```javascript
db.size_reach.stats()
```

This command returns collection storage information.

### Important storage fields

| Field | Meaning |
|---|---|
| `count` | Number of documents |
| `size` | Logical size of documents |
| `storageSize` | Allocated collection storage |
| `totalIndexSize` | Total index storage |
| `totalSize` | Collection storage plus index storage |
| `avgObjSize` | Average document size |
| `nindexes` | Number of indexes |

### Example output from our experiment

```javascript
{
    size: 96900,
    count: 100,
    storageSize: 24576,
    totalIndexSize: 20480,
    totalSize: 45056,
    avgObjSize: 969,
    nindexes: 1
}
```

### Understanding the difference

`size` represents the logical size of the documents.

`storageSize` represents the storage allocated for the collection.

`totalIndexSize` represents the space used by indexes.

These values are different because MongoDB uses storage allocation, compression and indexes.

### Check storage engine statistics

```javascript
db.serverStatus().wiredTiger
```

This provides detailed WiredTiger statistics, including cache, block manager, B-tree, checkpoint and eviction information.

## MongoDB Schema Validation

MongoDB is flexible, but flexibility does not mean we must allow every type of data.

Schema validation helps us control what kind of documents can be inserted or updated.

For example, an employee's age should be a number, and a department should contain an allowed value.

### Create a collection with validation

```javascript
db.createCollection("employees", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                emp_name: {
                    bsonType: "string"
                },
                age: {
                    bsonType: "int"
                },
                salary: {
                    bsonType: "double"
                }
            }
        }
    }
})
```

Here, MongoDB checks the BSON types of the specified fields.

### BSON type validation

We tested the difference between integer and double values.

For example:

```javascript
db.demo_bson_type.insertOne({
    emp_name: "Arul",
    age: 23,
    salary: 34000
})
```

The insertion failed because MongoDB interpreted `34000` as an integer, while the validator expected a double.

This shows that BSON types matter during schema validation.

### Enum validation

Enum restricts a field to a predefined set of values.

```javascript
db.createCollection("demo_enum", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                dept: {
                    bsonType: "string",
                    enum: [
                        "IT",
                        "HR",
                        "Finance",
                        "Accounts"
                    ]
                }
            }
        }
    }
})
```

Valid:

```javascript
db.demo_enum.insertOne({
    dept: "IT"
})
```

Invalid:

```javascript
db.demo_enum.insertOne({
    dept: "GM"
})
```

The second insertion fails because `GM` is not included in the allowed values.

### Minimum and Maximum validation

We can restrict numerical values using `minimum` and `maximum`.

```javascript
db.createCollection("demo_min_max", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                age: {
                    bsonType: "int",
                    minimum: 18,
                    maximum: 60
                }
            }
        }
    }
})
```

This accepts ages between 18 and 60.

### Pattern validation

Pattern validation uses regular expressions.

```javascript
db.createCollection("demo_pattern", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                emp_code: {
                    bsonType: "string",
                    pattern: "^EMP[0-9]{3}$"
                }
            }
        }
    }
})
```

Valid example:

```javascript
{
    emp_code: "EMP123"
}
```

The pattern requires the code to start with `EMP`, followed by exactly three digits.

## Validation Level

Validation level controls when MongoDB applies validation rules.

We studied three validation levels.

### Strict

Strict validation applies validation rules to all inserts and updates.

```javascript
db.runCommand({
    collMod: "demo_validation_lvl",
    validationLevel: "strict"
})
```

Even if a document already exists, an update that produces an invalid document will be rejected.

### Moderate

Moderate validation applies validation rules to new documents and updates to documents that already satisfy validation.

Existing documents that do not satisfy validation can be updated without being required to satisfy the rules.

### Off

Off disables validation checking.

```javascript
db.runCommand({
    collMod: "demo_validation_lvl",
    validationLevel: "off"
})
```

We tested this by inserting a document with a salary of 14,000 even though the validator required a salary greater than 20,000.

The insertion was accepted because validation was disabled.

## Validation Action

Validation action controls what MongoDB does when a document fails validation.

### Error

MongoDB rejects invalid documents.

```javascript
db.runCommand({
    collMod: "demo_validation_lvl",
    validationAction: "error"
})
```

### Warn

MongoDB allows the operation but logs a validation warning.

### Validation Level vs Validation Action

| Validation Level | Validation Action |
|---|---|
| Strict | Error |
| Moderate | Warn |
| Off | Controls when validation is applied |
 
These settings work together.

For example, strict + error means MongoDB checks all inserts and updates and rejects documents that fail validation.

## MongoDB Replica Set

A replica set is a group of MongoDB servers that maintain the same dataset.

It provides redundancy and automatic failover.

### Replica set architecture

```text
            Replica Set
                 |
        +--------+--------+
        |                 |
        v                 v
     Primary           Secondary
        |                 ^
        |                 |
        +---- Replication-+
```

### Primary

The primary node receives write operations.

It records database changes in the operation log called the oplog.

### Secondary

Secondary nodes replicate changes from the primary using the oplog.

They maintain copies of the primary's data.

### Oplog

The oplog is a special capped collection that records operations performed on the primary.

Secondaries use it to replicate changes.

### Replica set commands

Check replica set status:

```javascript
rs.status()
```

Initialize a replica set:

```javascript
rs.initiate()
```

Check replica set configuration:

```javascript
rs.conf()
```

### Our replica set experiment

We configured a replica set named:

```javascript
rs0
```

Our terminal showed:

```text
rs0 [direct: primary] payment_details>
```

We checked its status:

```javascript
rs.status()
```

The output showed:

```javascript
{
    set: "rs0",
    myState: 1,
    term: Long("5"),
    heartbeatIntervalMillis: 2000,
    votingMembersCount: 1,
    writableVotingMembersCount: 1
}
```

Our setup contained one voting member, which was the primary.

A single-member replica set is useful for learning and testing replica set functionality, but it does not provide failover protection.

## MongoDB Local and Atlas Connection Using Node.js

We also experimented with connecting MongoDB through Node.js.

We tested both local MongoDB and MongoDB Atlas.

### Local MongoDB connection

A local connection uses the MongoDB server running on our computer.

Example connection string:

```javascript
mongodb://127.0.0.1:27017/my_database
```

### MongoDB Atlas connection

Atlas uses a cloud connection string.

```javascript
mongodb+srv://username:password@cluster.mongodb.net/my_database
```

Credentials should be stored in environment variables instead of being hardcoded.

### Environment variables

Example `.env`:

```env
LOCAL_MONGO_URI=mongodb://127.0.0.1:27017/my_database

ATLAS_MONGO_URI=your_atlas_connection_string
```

### Performance experiment

We inserted and retrieved 50 user documents using both local MongoDB and Atlas.

Our local test output:

```text
Connected to LOCAL MongoDB
Inserted users: 50
Insertion time: 31.44 ms
Fetched users: 50
Query time: 7.66 ms
MongoDB connection closed
```

We also ran the same experiment against Atlas.

This helped us understand that local and cloud database operations can have different response times because of network latency and infrastructure differences.

The results from a small test are not enough to conclude that one environment is always faster.

## Mongoose

Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js.

It provides a structured way to define schemas, create models and interact with MongoDB.

### Why use Mongoose?

MongoDB itself is flexible, but application development often needs consistent data structures.

Mongoose provides:

- Schema definitions
- Models
- Validation
- Middleware
- Query helpers
- Relationship handling

### Schema

A schema defines the structure and rules for documents managed through a Mongoose model.

Example:

```javascript
const course_schema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    category: {
        type: String,
        required: true
    }
});
```

### Model

A model is created using a schema.

```javascript
const Course = mongoose.model(
    "Course",
    course_schema
);
```

We use the model to perform database operations.

### Validation

Mongoose supports validation rules such as:

- `required`
- `min`
- `max`
- `minlength`
- `maxlength`
- `enum`
- Custom validation

Example:

```javascript
const enrollment_schema = new mongoose.Schema({
    progress: {
        type: Number,
        min: [0, "Progress cannot be below 0"],
        max: [100, "Progress must be between 0 and 100"]
    }
});
```

We tested the enrollment validation.

When we attempted to insert a progress value outside the allowed range, Mongoose returned:

```text
Enrollment validation failed:
progress: Progress must be between 0 and 100
```

This demonstrated how Mongoose validates application data before saving it.

### MongoDB validation vs Mongoose validation

| MongoDB Validation | Mongoose Validation |
|---|---|
| Applied at the database level | Applied through Mongoose |
| Protects documents written through different clients | Protects operations using Mongoose |
| Uses MongoDB validators | Uses Mongoose schema rules |
| Works independently of Node.js | Requires Mongoose |

Both can be used together.

---

## Important Commands We Have Used

| Command | Purpose |
|---|---|
| `show dbs` | Displays databases |
| `use database_name` | Switches database |
| `show collections` | Displays collections |
| `db` | Shows current database |
| `db.createCollection()` | Creates a collection |
| `db.insertOne()` | Inserts one document |
| `db.insertMany()` | Inserts multiple documents |
| `db.find()` | Retrieves documents |
| `db.findOne()` | Retrieves one document |
| `db.updateOne()` | Updates one document |
| `db.updateMany()` | Updates multiple documents |
| `db.deleteOne()` | Deletes one document |
| `db.deleteMany()` | Deletes multiple documents |
| `db.aggregate()` | Runs an aggregation pipeline |
| `db.stats()` | Displays database statistics |
| `db.collection.stats()` | Displays collection statistics |
| `db.serverStatus()` | Displays server statistics |
| `rs.status()` | Displays replica set status |
| `rs.conf()` | Displays replica set configuration |
| `db.dropDatabase()` | Deletes the current database |

## API endpoints

## user

post

http://localhost:3000/api/users

body

{
    "name": "Dinesh",
    "email": "dinesh@gmail.com",
    "age": 22,
    "role": "student"
}

get

http://localhost:3000/api/users

get by id

http://localhost:3000/api/users/675abc123456789012345678

put update user

http://localhost:3000/api/users/675abc123456789012345678

body

{
    "name": "Dinesh Kumar",
    "age": 23,
    "role": "instructor"
}

delete

http://localhost:3000/api/users/675abc123456789012345678


##courses

get

http://localhost:3000/api/courses

post

http://localhost:3000/api/courses

body content
{
    "title": "MongoDB Advanced",
    "description": "Learn MongoDB from basics to advanced",
    "category": "Database",
    "instructor": "675abc123456789012345678",
    "lessons": [
        "675abc123456789012345679",
        "675abc123456789012345680"
    ]
}

get by id

http://localhost:3000/api/courses/675abc123456789012345678

put

http://localhost:3000/api/courses/

{
    "title": "MongoDB for Beginners",
    "category": "Database"
}

delete

http://localhost:3000/api/courses/675abc123456789012345678


course emmbedded

post 

http://localhost:3000/api/embedded-courses

{
    "title": "Node.js Course",
    "description": "Learn Node.js and Express",
    "category": "Backend",
    "instructor": "675abc123456789012345678",
    "lessons": [
        {
            "title": "Introduction to Node.js",
            "content": "Understanding Node.js",
            "duration": 30
        },
        {
            "title": "Express.js",
            "content": "Building APIs using Express",
            "duration": 45
        }
    ]
}

add embedded lesson

http://localhost:3000/api/embedded-courses/675abc123456789012345678/lessons

{
    "title": "MongoDB Integration",
    "content": "Connecting MongoDB with Node.js",
    "duration": 40
}

update

PUT
 /api/embedded-courses/:course_id/lessons/:lesson_id

 {
    "title": "Advanced MongoDB Integration",
    "duration": 60
}

delete Embedded Lesson

http://localhost:3000/api/embedded-courses/675abc123456789012345678/lessons/675abc123456789012345679


POST	/api/bulk/lessons	Insert multiple lessons manually

POST	/api/bulk/generate-lessons	Automatically generate and insert 50 lessons

POST	/api/bulk/generate-courses	Automatically generate and insert 50 courses

## enrollments

http://localhost:3000/api/enrollments

post 

{
    "course": "675abc123456789012345678",
    "student": "675abc123456789012345679",
    "progress": 0
}

get

http://localhost:3000/api/enrollments


put

http://localhost:3000/api/enrollments/675abc123456789012345680

{
    "progress": 75
}

delete

{
    "progress": 75
}