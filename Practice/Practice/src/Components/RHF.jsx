import { useForm } from "react-hook-form"

const RHF = () => {
    console.log("rendering")
    let {register,
        handleSubmit,
        reset,
        formState: {errors},

    } = useForm()


    
  const formSubmit = (data) =>{
    console.log(data)
    reset()
  }
  return (
    <form onSubmit = {handleSubmit(formSubmit)}




        className="mx-auto mt-12 flex max-w-sm flex-col gap-4 rounded-lg bg-white p-6 shadow-md">
      <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
        Name
        <input
            {...register('Name')}
          className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
        Email
        <input
        {...register('email')}
          className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
        Password
        <input
        {...register('password')}
          className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        />
      </label>
      <button
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        Submit
      </button>
    </form>
  )
}

export default RHF