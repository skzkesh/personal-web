type SectionTitleProps = {
  children: React.ReactNode;
};

export const SectionTitle = ({ children }: SectionTitleProps) => (
  <div className="flex justify-center items-center text-white text-3xl font-bold">
    {children}
  </div>
);