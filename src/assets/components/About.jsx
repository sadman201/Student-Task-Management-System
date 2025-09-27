import Container from "./global/Container";

const About = () => {
  return (
    <Container>
      <div className=" space-y-11 font-medium sm:ml-5 mt-3 text-xl">
        <h1>
          The Student Task Management System is a simple and effective platform
          designed to help students organize their study tasks, assignments, and
          deadlines in one place.
        </h1>
        <h1>
          This system was created to solve the common problem of missed
          deadlines and disorganized schedules, with the mission to improve
          student productivity and time management.
        </h1>
        <h1>
          Key features include the ability to add, edit, and delete tasks, track
          pending and completed work, set reminders for deadlines, and
          categorize tasks by subject or type.
        </h1>
        <h1>
          The system is mainly built for students at school, college, or
          university level, but teachers can also use it to monitor progress if
          needed.
        </h1>
        <h1>
          By using this platform, students can save time, stay organized, and
          ultimately enhance their academic performance.
        </h1>
        <h1 className="text-3xl font-bold">
          Developed by : <span className="text-amber-600">Sadman</span>
        </h1>
      </div>
    </Container>
  );
};

export default About;
