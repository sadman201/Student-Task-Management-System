import Container from "./global/Container";
import image1 from "../../assets/images/homeImage.jpeg";
import { Link } from "react-router";

const Home = () => {
  return (
    <Container>
      <div  className="flex justify-around items-center  gap-5 mt-5  sm:mt-10 flex-col-reverse sm:flex-row">
        {/* home page title */}
      <div className="space-y-10 text-center">
       <h1 className="font-bold text-[#1D3556]  text-4xl sm:text-6xl">
  Student Task <br /> Management
</h1>

        <p className="font-semibold text-2xl text-[#636B7E]">Keep track of assignments, exams, and  <br /> projects easily one place!</p>
        <Link to={`/tasks`} className="btn bg-[#1A77F2] text-white border-[#005fd8]">
          Get Started 
        </Link>
      </div>
      {/* home page image */}
     <div className="w-full max-w-[350px]">
  <img className="w-full rounded-full" src={image1} alt="home image" />
</div>

      </div>
    </Container>
  );
};

export default Home;
