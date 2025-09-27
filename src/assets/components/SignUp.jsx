import { useForm } from "react-hook-form";

import Container from "./global/Container";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleSignUp = (data) => {
    console.log(data);
  };
  return (
    <Container>
      <div className="flex justify-center items-center h-[calc(100vh-250px)] max-w-sm mx-auto">
        <form onSubmit={handleSubmit(handleSignUp)}>
          {/* signup title */}
          <div className="text-center">
            <h1 className="text-5xl font-serif font-bold text-[#FB9E3A]">
              Task Form
            </h1>
            <p className="text-xl text-gray-600 mt-2"> Your Task Hare</p>
          </div>
          <div className="  space-y-4 mt-3 w-[500px]">
            <div className="flex flex-col gap-1 font-medium w-full">
              {/* name  */}
              <label>Task Name</label>
              <input
                {...register("name", { required: "Name Must Provide" })}
                type="text"
                placeholder="task name"
                className="input input-info w-full"
              />
              {errors?.name && (
                <p className="text-red-400 text-sm">{errors?.name?.message}</p>
              )}
            </div>
            {/* Email */}
            <div className="flex flex-col gap-1 font-medium">
              <label>Date</label>
              <input
                {...register("date", {
                  required: "Date Must Provide"
                 
                })}
                type="date"
                className="input input-info w-full"
              />
              {errors?.email && (
                <p className="text-red-400 text-sm">{errors?.email?.message}</p>
              )}
            </div>
            {/* password */}
            <div className="flex flex-col gap-1 font-medium">
              <label>Priority</label>
              <select
              {...register("Priority",{required : "Priority Must Provide" })}
              
              className="border  p-2 border-sky-300 outline-sky-500 rounded-md">

                <option> Select Priority </option>
                <option> High </option>
                <option> Mediam</option>
                <option> Low </option>
               
              </select>

              {errors?.password && (
                <p className="text-red-600 text-sm">
                  {errors?.password?.message}
                </p>
              )}
            </div>
            <button type="submit" className="btn btn-accent w-full text-xl text-white">
              Submit
            </button>
          </div>
        </form>
      </div>
    </Container>
  );
};

export default SignUp;
