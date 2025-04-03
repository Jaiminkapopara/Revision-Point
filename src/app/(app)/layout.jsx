import { Suspense } from "react";

const layout = ({ children }) => {
  return (
    <>
      <Suspense fallback={<>Loading...</>}>{children}</Suspense>
    </>
  );
};

export default layout;
