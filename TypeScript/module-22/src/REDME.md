prompt: teach me ts " as unknown " and " as const " very simply to beginner to advanced level as professional in bangla.

অবশ্যই। TypeScript-এর as unknown আর as const—দুটোই প্রথমে confusing লাগে, কিন্তু মূল ধারণা খুব সহজ। আমি একদম beginner → intermediate → advanced → professional level-এ Bangla-তে শেখাচ্ছি।
1. আগে বুঝি as কী?

TypeScript-এ as মানে মোটামুটি:

    “TypeScript, এই value-টাকে আমি এই type হিসেবে treat করতে চাই।”

যেমন:

const value = "hello" as string;

এখানে আমরা বলছি:

    value-কে string হিসেবে ধরো।

এটাকে বলে type assertion।

⚠️ গুরুত্বপূর্ণ: as runtime-এ কোনো conversion করে না।

const value = "123" as number;

এটা "123"-কে সত্যিকারের number বানায় না। এটা শুধু TypeScript-কে একটা type-related instruction দেয়।
2. as unknown — একদম সহজভাবে

প্রথমে unknown বুঝি।

let value: unknown;

এর মানে:

    “আমি জানি না value-এর ভিতরে কী type-এর data আছে।”

এটা any-এর মতো মনে হতে পারে, কিন্তু খুব গুরুত্বপূর্ণ পার্থক্য আছে।
any

let value: any = "hello";

value.toUpperCase();
value.foo.bar();
value();

TypeScript প্রায় সবকিছু allow করবে।
unknown

let value: unknown = "hello";

value.toUpperCase(); // ❌ Error

কারণ TypeScript বলছে:

    “তুমি বলছো তুমি জানো না এটা কী। তাহলে সরাসরি method চালাবে কীভাবে?”

আগে check করতে হবে:

if (typeof value === "string") {
  value.toUpperCase(); // ✅
}

তাই:

    unknown = আমি জানি না, আগে যাচাই করো।

3. তাহলে as unknown কী?

ধরো:

const value = something as unknown;

এখানে তুমি বলছো:

    “TypeScript, আপাতত এটাকে unknown হিসেবে ধরো।”

এটা সাধারণত type manipulation-এর সময় বেশি গুরুত্বপূর্ণ।

বিশেষ করে যখন TypeScript সরাসরি এক type থেকে আরেক type-এ assertion করতে দিতে চায় না।
4. কেন as unknown as X দেখা যায়?

এটা খুব common advanced pattern:

const value = something as unknown as string;

এখানে দুই ধাপ:

something
   ↓
unknown
   ↓
string

মানে:

    “আমি জানি এই value-টা সরাসরি string হিসেবে compatible না। তাই আগে unknown বানাও, তারপর string হিসেবে assert করো।”

Example

const value = 123 as unknown as string;

এখন TypeScript-এর কাছে:

value: string

কিন্তু runtime-এ value এখনও number 123!

console.log(value); 
// 123

এখানেই danger।

তাই as unknown as string কোনো magic conversion না।
5. as unknown as কি ব্যবহার করা উচিত?

সাধারণ application code-এ খুব কম ব্যবহার করা ভালো।

কারণ:

const age = 123 as unknown as string;

TypeScript-কে essentially বলছো:

    “আমি জানি তুমি disagree করছো, কিন্তু আমাকে বিশ্বাস করো।”

এটা type safety দুর্বল করতে পারে।

তবে কিছু ক্ষেত্রে legitimate:

    external library-এর ভুল/অসম্পূর্ণ typings

    complex generic types

    migration

    legacy JavaScript code

    testing

    advanced type-level programming

Professional code-এ প্রশ্ন হওয়া উচিত:

    “আমি কেন TypeScript-এর type system bypass করছি?”

6. এবার আসি as const-এ

এটা as unknown থেকে সম্পূর্ণ আলাদা concept।

as const মূলত বলে:

    “এই value-টাকে যতটা সম্ভব literal এবং readonly হিসেবে রাখো।”

7. Normal inference বনাম as const

দেখো:

const name = "Rahim";

TypeScript এখানে সাধারণত বুঝবে:

const name: "Rahim"

কারণ const variable reassign করা যায় না।

কিন্তু object-এ ব্যাপারটা interesting:

const user = {
  name: "Rahim",
  age: 25
};

TypeScript সাধারণত infer করবে:

{
  name: string;
  age: number;
}

অর্থাৎ:

user.name = "Karim"; // ✅
user.age = 30;       // ✅

8. as const দিলে কী হয়?

const user = {
  name: "Rahim",
  age: 25
} as const;

এখন TypeScript infer করবে:

{
  readonly name: "Rahim";
  readonly age: 25;
}

অর্থাৎ:

user.name = "Karim"; // ❌
user.age = 30;       // ❌

কারণ as const object-টাকে readonly এবং literal types হিসেবে preserve করেছে।
9. সবচেয়ে সহজ comparison
Without as const

const colors = ["red", "green", "blue"];

TypeScript:

string[]

তাই:

colors.push("yellow"); // ✅

With as const

const colors = ["red", "green", "blue"] as const;

TypeScript:

readonly ["red", "green", "blue"]

এখন:

colors.push("yellow"); // ❌

আরও interesting:

type Color = typeof colors[number];

হয়ে যাবে:

type Color = "red" | "green" | "blue";

🔥 এখানেই as const professional TypeScript-এ অনেক powerful।
10. Literal type কী?

এটা খুব ভালোভাবে বুঝো।

সাধারণ:

let direction: string;

মানে যেকোনো string:

direction = "left";
direction = "right";
direction = "hello";

কিন্তু:

let direction: "left" | "right";

মানে শুধু:

"left"
"right"

Allowed।

এগুলোকে বলে literal types।

as const literal type preserve করতে সাহায্য করে।
11. Real-world example: configuration

ধরো:

const config = {
  method: "GET",
  cache: "no-cache"
};

তুমি চাইছো:

method

শুধু "GET" হোক।

তাহলে:

const config = {
  method: "GET",
  cache: "no-cache"
} as const;

এখন:

config.method

এর type:

"GET"

না যে:

string

12. as const এবং discriminated unions

এটা professional TypeScript-এর খুব গুরুত্বপূর্ণ use case।

const actions = {
  increment: {
    type: "INCREMENT"
  },
  decrement: {
    type: "DECREMENT"
  }
} as const;

এখানে:

actions.increment.type

এর type:

"INCREMENT"

এবং:

actions.decrement.type

এর type:

"DECREMENT"

এটা Redux, state management, event systems ইত্যাদিতে খুব useful।
13. as const শুধু readonly না

এখানে একটা common misunderstanding আছে।

অনেকে ভাবে:

    as const = readonly

আংশিকভাবে ঠিক, কিন্তু পুরো ব্যাপারটা হলো:
as const তিনটা গুরুত্বপূর্ণ কাজ করে:

1. Literal types preserve করে

"hello"

→ "hello"

2. Object properties readonly করে

{
  name: "Rahim"
}

→

{
  readonly name: "Rahim"
}

3. Array-কে readonly tuple বানায়

["a", "b"]

→

readonly ["a", "b"]

14. as unknown বনাম as const

এক লাইনে:
Feature	কাজ
as unknown	value-কে unknown হিসেবে treat করা
as unknown as X	দুই ধাপে type assertion করা
as const	literal type + readonly-ness preserve করা

সহজ mental model:

as unknown
    ↓
"আমি জানি না এটা কী"

as const
    ↓
"এটা ঠিক এই value-টাই, এটাকে narrow/readonly রাখো"

15. Beginner → Advanced example

ধরো:

const status = "success";

এটা simple।

এখন:

const status = "success" as const;

এখানে explicitly বলছি:

status: "success"

এবার object:

const response = {
  status: "success",
  code: 200
} as const;

Type:

{
  readonly status: "success";
  readonly code: 200;
}

তারপর:

type Response = typeof response;

হবে:

type Response = {
  readonly status: "success";
  readonly code: 200;
};

16. typeof + as const = খুব powerful pattern

এই pattern মনে রাখো:

const roles = ["admin", "user", "guest"] as const;

type Role = typeof roles[number];

ফল:

type Role = "admin" | "user" | "guest";

তারপর:

function login(role: Role) {
  // ...
}

এখন:

login("admin"); // ✅
login("user");  // ✅
login("guest"); // ✅

login("owner"); // ❌

🔥 এটাই real-world TypeScript-এর খুব useful pattern।
17. আরেকটা professional pattern

const DIRECTIONS = {
  UP: "up",
  DOWN: "down",
  LEFT: "left",
  RIGHT: "right"
} as const;

এখন:

type Direction =
  typeof DIRECTIONS[keyof typeof DIRECTIONS];

ফল:

type Direction =
  | "up"
  | "down"
  | "left"
  | "right";

এখন function:

function move(direction: Direction) {
  console.log(direction);
}

move("up");    // ✅
move("left");  // ✅
move("hello"); // ❌

এটা professional TypeScript code-এ অনেক দেখা যায়।
18. as const বনাম readonly

দুটো এক জিনিস না।

তুমি manually লিখতে পারো:

const user: {
  readonly name: string;
} = {
  name: "Rahim"
};

কিন্তু:

const user = {
  name: "Rahim"
} as const;

অনেক concise।

এবং দ্বিতীয়টায় "Rahim"-ও literal type হিসেবে preserve হয়।
19. as unknown কখন ব্যবহার করবে?

ধরো API থেকে data আসছে:

const data: unknown = await fetchData();

এখন check:

if (
  typeof data === "object" &&
  data !== null
) {
  // এখন safely inspect করা যায়
}

এটা ভালো practice।
unknown ব্যবহার করার মূল জায়গা:

External data
     ↓
unknown
     ↓
validate/check
     ↓
known type

যেমন:

API
JSON
user input
catch(error)
external library

20. unknown বনাম any

Professional TypeScript-এ এটা খুব গুরুত্বপূর্ণ।
any

function process(data: any) {
  data.foo.bar.baz();
}

TypeScript:

    "ঠিক আছে 😐"

unknown

function process(data: unknown) {
  data.foo.bar.baz();
}

TypeScript:

    "না ভাই, আগে prove করো এটা কী। 😄"

তাই সাধারণভাবে:

    unknown হলো type-safe alternative to any যখন type আগে জানা নেই।

21. as unknown as কেন dangerous?

এই code:

const user = 123 as unknown as {
  name: string;
};

TypeScript এখন ভাবছে:

user.name

valid।

কিন্তু runtime:

user.name

বাস্তবে undefined হবে।

অর্থাৎ:

as unknown as

truth তৈরি করে না।

এটা শুধু compiler-কে assertion দেয়।
22. সবচেয়ে গুরুত্বপূর্ণ rule

এই তিনটা মনে রাখো:
as

    “TypeScript, এটাকে এই type হিসেবে ধরো।”

as unknown as

    “TypeScript, মাঝখানে unknown ব্যবহার করে আমার assertion-টা allow করো।”

as const

    “এই value-এর exact literal information preserve করো এবং readonly করো।”

23. একটা real-world mental model

ভাবো তুমি পুলিশ অফিসার।
any

লোকটা বলছে:

    “আমি কে জানি না।”

পুলিশ:

    “ঠিক আছে, যা ইচ্ছা করো।” 😄

unknown

লোকটা বলছে:

    “আমি কে জানি না।”

পুলিশ:

    “ID দেখাও, verify করি।”

as

লোকটা বলছে:

    “আমি একজন ডাক্তার।”

তুমি বললে:

    “ঠিক আছে, আপাতত ডাক্তার হিসেবেই ধরলাম।”

as unknown as Doctor

লোকটা প্রমাণ করতে পারছে না, কিন্তু তুমি বললে:

    “ঠিক আছে, আগে unknown, তারপর Doctor ধরে নিচ্ছি।”

⚠️ Risky।
as const

লোকটা বলছে:

    “আমার exact identity হলো ADMIN এবং এটা পরিবর্তন হবে না।”

তুমি বলছো:

    “ঠিক আছে, exact ADMIN হিসেবেই record করলাম।”

24. কখন কোনটা ব্যবহার করবে?
unknown

যখন সত্যিই type জানা নেই:

let data: unknown;

✅ Good.
as

যখন TypeScript-এর inference তুমি better জানো:

const element = document.getElementById("app") as HTMLDivElement;

তবে এখানে runtime reality নিশ্চিত কিনা সেটা তোমাকেই দায়িত্ব নিয়ে নিশ্চিত করতে হবে।
as const

যখন:

    exact values preserve করতে চাও

    readonly constants চাও

    union তৈরি করতে চাও

    configuration/constants তৈরি করছো

    discriminated unions ব্যবহার করছো

const STATUS = {
  SUCCESS: "success",
  ERROR: "error"
} as const;

as unknown as

শুধু যখন সত্যিই দরকার।

something as unknown as SomeType

এটা দেখলে professional developer হিসেবে নিজেকে প্রশ্ন করো:

    “আমি কি এখানে type system bypass করছি? নাকি আমার design/type definition ঠিক করা উচিত?”

25. Final cheat sheet 🧠

// Type assertion
value as string

মানে:

"TypeScript, এটাকে string হিসেবে treat করো."

// Unknown
value as unknown

মানে:

"এটার type সম্পর্কে এখন নিশ্চিত নই."

// Double assertion
value as unknown as User

মানে:

"আগে unknown, তারপর User হিসেবে assert করো."

⚠️ Powerful but risky.

// Const assertion
value as const

মানে:

"Exact literal type রাখো + readonly করো."

সবচেয়ে গুরুত্বপূর্ণ ৪টা example

const a = "hello" as string;

Normal type assertion

const b = something as unknown;

Unknown / নিরাপদভাবে অজানা type

const c = something as unknown as User;

Double assertion / type-system bypass

const d = {
  role: "admin",
  active: true
} as const;

Exact literals + readonly
এক লাইনে পুরো lesson:

    as unknown বলে “আমি জানি না”, as unknown as X বলে “তবুও X হিসেবে ধরে নাও”, আর as const বলে “এই value-টার exact form-টাই ধরে রাখো এবং পরিবর্তন হতে দিও না।”

যদি তুমি TypeScript সিরিয়াসলি শিখতে চাও, এরপর as, unknown, never, satisfies, typeof, keyof, typeof X[number], এবং as const কীভাবে একসাথে ব্যবহার করে professional-level types বানানো হয়—এই chain-টা শেখা সবচেয়ে valuable হবে।


==========================================================================


অবশ্যই। এবার আমরা Professional TypeScript Type System Roadmap-এর সবচেয়ে গুরুত্বপূর্ণ chain শিখি:

as const → typeof → keyof → typeof X[number] → satisfies → unknown → never

এগুলো আলাদা আলাদা feature মনে হলেও আসলে একসাথে ব্যবহার করলেই TypeScript-এর আসল power বোঝা যায়।

1. প্রথমে as const

ধরো:

const roles = ["admin", "user", "guest"];

TypeScript সাধারণত এটাকে ধরে:

string[]

কিন্তু:

const roles = ["admin", "user", "guest"] as const;

এখন type:

readonly ["admin", "user", "guest"]

অর্থাৎ exact values preserve হয়েছে।

2. typeof — value থেকে type বের করা

JavaScript-এ:

typeof "hello"

runtime-এ "string" দেয়।

কিন্তু TypeScript-এ:

const user = {
  name: "Rahim",
  age: 25
};


type User = typeof user;

এখন User হয়ে গেল:

{
  name: string;
  age: number;
}

অর্থাৎ:

value
  ↓
typeof
  ↓
type

এটা খুব গুরুত্বপূর্ণ।

3. typeof + as const

এবার:

const roles = ["admin", "user", "guest"] as const;


type Roles = typeof roles;

Roles:

readonly ["admin", "user", "guest"]

কিন্তু আমরা সাধারণত চাই:

"admin" | "user" | "guest"

এখানেই আসে:

4. typeof X[number]

এটা প্রথমে অদ্ভুত লাগবে।

type Role = typeof roles[number];

ফল:

type Role = "admin" | "user" | "guest";

কেন?

roles:

readonly ["admin", "user", "guest"]

[number] মানে:

এই array/tuple-এর যেকোনো numeric index-এর value type আমাকে দাও।

অর্থাৎ:

roles[0] → "admin"
roles[1] → "user"
roles[2] → "guest"

তাই:

typeof roles[number]

→

"admin" | "user" | "guest"

🔥 এটা মুখস্থ করার মতো professional pattern।

5. Real-world example
const COLORS = ["red", "green", "blue"] as const;


type Color = typeof COLORS[number];

এখন:

function paint(color: Color) {}


paint("red");   // ✅
paint("green"); // ✅
paint("blue");  // ✅


paint("black"); // ❌

তুমি এক জায়গায় values define করেছো এবং সেখান থেকেই type তৈরি করেছো।

এটা খুব ভালো design।

6. এবার keyof

ধরো:

const user = {
  name: "Rahim",
  age: 25,
  email: "rahim@example.com"
};

Type:

type User = typeof user;

এখন:

type UserKey = keyof User;

ফল:

"name" | "age" | "email"

অর্থাৎ:

keyof object-এর সব keys-এর union তৈরি করে।

7. keyof typeof

এটা খুব common professional pattern।

const STATUS = {
  SUCCESS: "success",
  ERROR: "error",
  LOADING: "loading"
} as const;

এখন:

type StatusKey = keyof typeof STATUS;

ফল:

"SUCCESS" | "ERROR" | "LOADING"

আর:

type StatusValue = typeof STATUS[keyof typeof STATUS];

ফল:

"success" | "error" | "loading"

দুটোর পার্থক্য:

key
 ↓
"SUCCESS" | "ERROR" | "LOADING"


value
 ↓
"success" | "error" | "loading"
8. এই pattern খুব ভালোভাবে শেখো
const DIRECTIONS = {
  UP: "up",
  DOWN: "down",
  LEFT: "left",
  RIGHT: "right"
} as const;


type Direction =
  typeof DIRECTIONS[keyof typeof DIRECTIONS];

এখন:

type Direction =
  | "up"
  | "down"
  | "left"
  | "right";

তারপর:

function move(direction: Direction) {
  // ...
}

এখন:

move("up");     // ✅
move("left");   // ✅
move("hello");  // ❌
9. এবার আসি satisfies-এ

এটা as-এর মতো দেখায়:

const user = {
  name: "Rahim"
} satisfies User;

কিন্তু as আর satisfies এক জিনিস নয়।

as
const user = {
  name: "Rahim"
} as User;

তুমি TypeScript-কে বলছো:

“এটাকে User হিসেবে ধরো।”

satisfies
const user = {
  name: "Rahim"
} satisfies User;

তুমি বলছো:

“Check করো এটা User requirements satisfy করে কিনা, কিন্তু এর নিজের সবচেয়ে specific type information নষ্ট করো না।”

এটা professional TypeScript-এ অনেক valuable।

10. satisfies কেন দরকার?

ধরো:

type Config = {
  mode: "dark" | "light";
};

এখন:

const config: Config = {
  mode: "dark"
};

এখানে config.mode broadly dark | light হিসেবে দেখা হতে পারে।

কিন্তু:

const config = {
  mode: "dark"
} satisfies Config;

এখানে TypeScript exact information preserve করতে পারে।

11. as const + satisfies

🔥 এই combination professional TypeScript-এ দারুণ useful।

type Route = {
  path: string;
  method: "GET" | "POST";
};


const routes = {
  users: {
    path: "/users",
    method: "GET"
  },
  createUser: {
    path: "/users",
    method: "POST"
  }
} as const satisfies Record<string, Route>;

এখানে দুইটা কাজ হচ্ছে:

satisfies

Check করছে:

প্রতিটি route কি Route-এর structure follow করছে?
as const

Exact values preserve করছে:

"/users"
"GET"
"POST"

এবং readonly করছে।

12. as বনাম satisfies

এটা মনে রাখো:

value as Type

= আমি compiler-কে assertion দিচ্ছি

আর:

value satisfies Type

= compiler, তুমি verify করো

একটা mental model:

as
↓
"Trust me."


satisfies
↓
"Check me."

🔥 Professional code-এ satisfies অনেক সময় as-এর চেয়ে safer।

13. এবার unknown

আগের lesson-এর concept একটু deeper করি।

function process(data: unknown) {
  // data.foo ❌
}

TypeScript তোমাকে বাধ্য করবে আগে verify করতে।

function process(data: unknown) {
  if (typeof data === "string") {
    console.log(data.toUpperCase());
  }
}

এটাকে বলে type narrowing।

14. Type narrowing

শুরু:

data: unknown

তারপর:

if (typeof data === "string") {

TypeScript বুঝে:

data: string

তারপর:

data.toUpperCase();

valid।

Mental model:

unknown
   ↓
check
   ↓
narrow
   ↓
safe type
15. Object check
function process(data: unknown) {
  if (
    typeof data === "object" &&
    data !== null
  ) {
    // object
  }
}

তবে শুধু object check করলেই exact shape জানা যায় না।

সেখানেই type guard আসে।

16. Custom Type Guard
type User = {
  name: string;
  age: number;
};

এখন:

function isUser(value: unknown): value is User {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }


  const obj = value as Record<string, unknown>;


  return (
    typeof obj.name === "string" &&
    typeof obj.age === "number"
  );
}

এখন:

function process(data: unknown) {
  if (isUser(data)) {
    console.log(data.name);
    console.log(data.age);
  }
}

isUser() true হলে TypeScript জানে:

data: User

এটা professional TypeScript-এর গুরুত্বপূর্ণ concept।

17. এবার never

never খুব interesting।

এর মানে:

এমন value যা কখনো exist করবে না।

Example:

function fail(message: string): never {
  throw new Error(message);
}

Function কখনো normal value return করে না।

18. never কোথায় সবচেয়ে powerful?

Exhaustive checking।

ধরো:

type Status =
  | "success"
  | "error"
  | "loading";

Function:

function handleStatus(status: Status) {
  switch (status) {
    case "success":
      return "Done";


    case "error":
      return "Failed";


    case "loading":
      return "Wait";
  }
}

সব cases handle করা হয়েছে।

কিন্তু future-এ যদি:

type Status =
  | "success"
  | "error"
  | "loading"
  | "cancelled";

যোগ করো?

তখন compiler-কে সেটা ধরতে সাহায্য করা যায়।

19. Exhaustive checking pattern
function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${value}`);
}

তারপর:

function handleStatus(status: Status) {
  switch (status) {
    case "success":
      return "Done";


    case "error":
      return "Failed";


    case "loading":
      return "Wait";


    default:
      return assertNever(status);
  }
}

এখন নতুন status যোগ করলে compiler error দেবে।

🔥 এটা large production codebase-এ খুব useful।

20. এখন সবগুলো একসাথে

এবার একটা realistic example:

const STATUS = {
  SUCCESS: "success",
  ERROR: "error",
  LOADING: "loading"
} as const;

এখানে:

as const

exact values preserve করছে।

তারপর:

type Status =
  typeof STATUS[keyof typeof STATUS];

এখন:

"success" | "error" | "loading"

তারপর:

function assertNever(value: never): never {
  throw new Error(`Unexpected status: ${value}`);
}

তারপর:

function handleStatus(status: Status) {
  switch (status) {
    case STATUS.SUCCESS:
      return "Done";


    case STATUS.ERROR:
      return "Something went wrong";


    case STATUS.LOADING:
      return "Please wait";


    default:
      return assertNever(status);
  }
}

এখানে একসাথে ব্যবহার হচ্ছে:

as const
    ↓
typeof
    ↓
keyof
    ↓
union type
    ↓
never
    ↓
exhaustive checking
21. Professional mental map 🧠

এই diagram-টা মনে রাখো:

                    TypeScript
                         │
          ┌──────────────┴──────────────┐
          │                             │
       Runtime                       Type System
          │                             │
       JavaScript                  TypeScript
                                        │
              ┌─────────────────────────┼──────────────────────┐
              │                         │                      │
           unknown                    typeof                 keyof
              │                         │                      │
         type check                  value → type          keys → union
              │                         │                      │
              └──────────────┬──────────┴──────────┬───────────┘
                             │                     │
                         as const             satisfies
                             │                     │
                     exact literals         validate shape
                             │
                       typeof X[number]
                             │
                         value union
                             │
                           never
                             │
                    exhaustive checking
22. এখন এই ৭টা line মুখস্থ না করে বুঝে রাখো
const values = ["a", "b", "c"] as const;

↓

type Value = typeof values[number];

↓

type Obj = typeof someObject;

↓

type Key = keyof Obj;

↓

type Value = Obj[keyof Obj];

↓

const config = {...} satisfies Config;

↓

function assertNever(x: never): never {}

এগুলো TypeScript-এর type manipulation vocabulary।

23. Beginner → Professional progression

তুমি যদি এই topic mastery করতে চাও, এই order-এ শেখা সবচেয়ে ভালো:

Level 1 — Foundation
string
number
boolean
array
object
type
interface
union
Level 2 — Narrowing
typeof
instanceof
in
unknown
type guards
Level 3 — Assertions
as
as const
non-null assertion (!)
Level 4 — Type operators
typeof
keyof
indexed access
typeof X[number]
Level 5 — Advanced validation
satisfies
discriminated unions
never
exhaustive checking
Level 6 — Generics
<T>
extends
constraints
generic functions
generic interfaces
Level 7 — Type programming
Partial
Required
Pick
Omit
Record
ReturnType
Parameters
Awaited
Conditional Types
Mapped Types
Template Literal Types
infer

এখান থেকে TypeScript সত্যিকার অর্থে advanced হয়ে যায়।

🔥 তোমার জন্য সবচেয়ে গুরুত্বপূর্ণ challenge

এই code দেখে নিজে explain করার চেষ্টা করো:

const ROLES = {
  ADMIN: "admin",
  USER: "user",
  GUEST: "guest"
} as const;


type Role =
  typeof ROLES[keyof typeof ROLES];


function checkRole(role: Role) {
  switch (role) {
    case ROLES.ADMIN:
      return "Full access";


    case ROLES.USER:
      return "Normal access";


    case ROLES.GUEST:
      return "Limited access";


    default:
      return assertNever(role);
  }
}


function assertNever(value: never): never {
  throw new Error(`Unexpected role: ${value}`);
}

তোমার মাথায় ideally এই flow তৈরি হওয়া উচিত:

ROLES
 ↓
as const
 ↓
exact keys + exact values
 ↓
typeof ROLES
 ↓
object type
 ↓
keyof typeof ROLES
 ↓
keys union
 ↓
typeof ROLES[keyof typeof ROLES]
 ↓
values union
 ↓
Role
 ↓
switch
 ↓
never
 ↓
exhaustive type safety

এটা বুঝে ফেললে তুমি শুধু syntax মুখস্থ করছো না—TypeScript কীভাবে type information manipulate করে সেটা বুঝতে শুরু করেছো।