import Button from './Button';

const meta = {
  component: Button,
};

export default meta;


export const Default = {
  args: {
    label: "label",
    variant: "default",
    size: "size",
    onClick: () => {
      console.log("clicked");
    }
  }
};

export const Primary = {
  args: {
    label: "label",
    variant: "primary",
    size: "size",
    onClick: () => {
      console.log("clicked");
    }
  }
};

export const Secondary = {
  args: {
    label: "label",
    variant: "secondary",
    size: "size",
    onClick: () => {
      console.log("clicked");
    }
  }
};
