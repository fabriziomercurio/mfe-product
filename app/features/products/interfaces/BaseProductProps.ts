interface BaseProductProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  generateDescriptionAIMethod: (product: { name: string; keywords: string[]; }) => Promise<{ message: string } | undefined>;
  descriptionAI: string;
  descriptionAIPassed: (description: string) => void;
  tags: any;
  setTags: any;
  name: string;
}