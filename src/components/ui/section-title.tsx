type SectionTitleProps = {
  children: React.ReactNode;
};

export const SectionTitle = ({ children }: SectionTitleProps) => (
  <div className="flex justify-center items-center text-[#5f7470] text-3xl font-bold">
    {children}
  </div>
);