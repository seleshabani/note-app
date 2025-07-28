import Button from './Button';

const meta = {
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    onClick: {
      action: 'clicked',
    },
    children: {
      control: 'text',
    },
  },
};

export default meta;


export const Default = {
  args: {
    variant: "default",
    size: "md",
    onClick: () => {
      console.log("clicked");
    }
  }
};

export const Primary = {
  args: {
    variant: "primary",
    size: "md",
    onClick: () => {
      console.log("clicked");
    }
  }
};

export const Secondary = {
  args: {
    variant: "secondary",
    size: "md",
    onClick: () => {
      console.log("clicked");
    }
  }
};
