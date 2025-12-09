import { useState } from "react";


export default function Counter() {
const [count, setCount] = useState(0);


return (
<div className="flex flex-col items-center gap-4 p-6">
<h1 className="text-2xl font-bold">click here to Count</h1>
<div className="text-xl">my Count: {count}</div>
<div className="flex gap-4">
<button
className="px-4 py-2 rounded-2xl shadow bg-gray-100 hover:bg-gray-200"
onClick={() => setCount(count + 1)}
>
Increment
</button>
<button
className="px-4 py-2 rounded-2xl shadow bg-gray-100 hover:bg-gray-200"
onClick={() => setCount(count - 1)}
>
Decrement
</button>
</div>
</div>
);
}