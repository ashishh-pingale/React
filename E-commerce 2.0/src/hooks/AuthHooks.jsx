import { useState } from "react"
import { useForm } from "react-hook-form"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router"
import { toast } from "react-toastify"
import { addUser, removeUser } from "../features/AuthSlice"

const useAuth = () => {

    const [regsiteredUser, setRegisteredUser] = useState(() => {
       return JSON.parse(localStorage.getItem('registeredUsers')) || []
    })
    let dispatch = useDispatch()
    let navigate = useNavigate()
    let { register, handleSubmit, reset, formState: { errors } } = useForm()

    const registerFrom = (data) => {
        setRegisteredUser((prev) => {
            let updatedUser = [...prev, data]
            localStorage.setItem('registeredUsers', JSON.stringify(updatedUser))
            return updatedUser
        })


    }

    const LoginFrom = (data) => {
        let user = regsiteredUser.find((val) =>{
            return val.email === data.email && val.password === data.password
            

        })
        console.log(user)

        if(!user) {
            toast.error('Invalid User')
            return
        }
        dispatch(addUser(user))
        localStorage.setItem('loggedInUser', JSON.stringify(user))
        toast.success('User Loged In')
        reset()
    }

    return {
        navigate,
        register,
        handleSubmit,
        reset,
        errors,
        registerFrom,
        LoginFrom
    }
}

export default useAuth