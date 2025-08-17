import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import './App.css';

const schema = yup.object().shape({
  fullName: yup.string().required("Full name is required"),
  password: yup.string().min(6, "Minimum 6 characters").required("Password is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().matches(/^[0-9]{10}$/, "Phone must be 10 digits").required("Phone number is required"),
  website: yup.string().url("Invalid URL").required("Website is required"),
  age: yup
    .number()
    .typeError("Age must be a number")
    .required("Age is required")
    .positive("Age must be positive")
    .integer("Age must be an integer"),
  salary: yup.number().typeError("Salary must be a number").required("Expected salary is required"),
  dob: yup
    .date()
    .typeError("Date of Birth is required")
    .required("Date of Birth is required"),
  gender: yup.string().required("Gender is required"),
  skills: yup.array().of(yup.string()).min(1, "Select at least one skill")
});

function App() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      skills: []  
    },
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Form submitted! Check console for details.");
    reset();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white w-full max-w-2xl p-6 rounded-lg border-t-8 border-blue-500 shadow-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-blue-500 mb-4">Job Application Form</h2>

       
        <div>
          <div className="flex items-center">
            <label className="w-56">Full Name:</label>
            <input {...register('fullName')} type="text" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
        </div>

       
        <div>
          <div className="flex items-center">
            <label className="w-56">Password:</label>
            <input {...register('password')} type="password" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

     
        <div>
          <div className="flex items-center">
            <label className="w-56">Email Address:</label>
            <input {...register('email')} type="email" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

      
        <div>
          <div className="flex items-center">
            <label className="w-56">Phone Number:</label>
            <input {...register('phone')} type="tel" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
        </div>


        <div>
          <div className="flex items-center">
            <label className="w-56">Website/Portfolio URL:</label>
            <input {...register('website')} type="url" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.website && <p className="text-red-500 text-sm mt-1">{errors.website.message}</p>}
        </div>

        <div>
          <div className="flex items-center">
            <label className="w-56">Age:</label>
            <input {...register('age', { valueAsNumber: true })} type="number" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>}
        </div>


        <div>
          <div className="flex items-center">
            <label className="w-56">Expected Salary:</label>
            <input {...register('salary', { valueAsNumber: true })} type="number" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.salary && <p className="text-red-500 text-sm mt-1">{errors.salary.message}</p>}
        </div>

      
        <div>
          <div className="flex items-center">
            <label className="w-56">Date of Birth:</label>
            <input {...register('dob', { setValueAs: (value) => value === "" ? undefined : value })} type="date" className="border p-2 flex-1 rounded-md" />
          </div>
          {errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob.message}</p>}
        </div>

      
        <div>
          <div className="flex items-center">
            <label className="w-56">Gender:</label>
            <div className="flex gap-4">
              <label><input {...register('gender')} type="radio" value="Male" /> Male</label>
              <label><input {...register('gender')} type="radio" value="Female" /> Female</label>
              <label><input {...register('gender')} type="radio" value="Other" /> Other</label>
            </div>
          </div>
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>}
        </div>

        <div>
          <div className="flex items-center">
            <label className="w-56">Skills:</label>
            <div className="flex gap-4 flex-wrap">
              <label><input {...register('skills')} type="checkbox" value="HTML" /> HTML</label>
              <label><input {...register('skills')} type="checkbox" value="CSS" /> CSS</label>
              <label><input {...register('skills')} type="checkbox" value="JavaScript" /> JavaScript</label>
              <label><input {...register('skills')} type="checkbox" value="React" /> React</label>
              <label><input {...register('skills')} type="checkbox" value="Node.js" /> Node.js</label>
            </div>
          </div>
          {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Additional Notes:</label>
          <textarea {...register('notes')} className="border p-2 w-full rounded-md"></textarea>
        </div>

        <div className="flex gap-4">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md">Submit</button>
          <button type="reset" className="bg-gray-300 px-4 py-2 rounded-md">Reset</button>
        </div>
      </form>
    </div>
  );
}

export default App;
