import Calculator from "@/components/Calculator";
import { MadeWithApplaa } from "@/components/made-with-applaa";

const Index = () => {
  return (
    <>
      <Calculator />
      <div className="fixed bottom-0 right-0 z-10">
        <MadeWithApplaa />
      </div>
    </>
  );
};

export default Index;