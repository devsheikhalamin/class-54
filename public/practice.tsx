// import { useState } from "react"
// import { Button } from "./components/ui/button"
// import { Input } from "./components/ui/input"

// function App() {

//     // const [email, setEmail] = useState('')
//     // const [password, setPassword] = useState('')
//     // const [userName, setUserName] = useState('')
//     // const [Number, setNumber] = useState('')

//     const [data, setData] = useState({
//         email: "",
//         password: "",
//         userName: "",
//         Number: ""
//     })

//     const SubmitFrom = (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         console.log(data);


//     }


//     const FormHandLer = (e: React.ChangeEvent<HTMLInputElement>) => {
//         setData({
//             ...data,
//             [e.target.name]: e.target.value
//         })

//         console.log(data);

//     }

//     return (
//         <div className="max-w-sm mx-auto p-8 mt-6 text-emerald-400">
//             <form onSubmit={SubmitFrom}>
//                 <Input value={data.email} onChange={FormHandLer} name="email" className="mb-3" type="email" placeholder="your email" />
//                 <Input value={data.password} onChange={FormHandLer} name="password" className="mb-3" type="password" placeholder="your password" />
//                 <Input value={data.userName} onChange={FormHandLer} name="UserName" className="mb-3" type="UserName" placeholder="UserName" />
//                 <Input value={data.Number} onChange={FormHandLer} name="Number" className="mb-3" type="Number" placeholder="your Number" />
//                 <Button className="w-full">Login</Button>
//             </form>
//         </div>
//     )
// }

// export default App






// < Button onClick = {() => setCount((prev) => prev + 1)} className = "bg-fuchsia-500" > Click me</ >