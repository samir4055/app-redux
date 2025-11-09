import AddTodo from "@/components/AddTodo";
import Todos from "@/components/Todos";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-svh flex justify-center items-center flex-col my-28">
      <div className="container  max-w-[50%]">
        <AddTodo></AddTodo>
        <Todos></Todos>
      </div>
    </div>
  );
}
