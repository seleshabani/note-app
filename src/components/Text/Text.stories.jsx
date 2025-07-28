import Text from './Text';

const meta = {
  component: Text,
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'serif-preset-1', 'serif-preset-2', 'serif-preset-3', 'serif-preset-4', 'serif-preset-5', 'serif-preset-6',
        'code-preset-1', 'code-preset-2', 'code-preset-3', 'code-preset-4', 'code-preset-5', 'code-preset-6',
        'text-preset-1', 'text-preset-2', 'text-preset-3', 'text-preset-4', 'text-preset-5', 'text-preset-6',
      ], 
    },
    children: {
      control: 'text',
    },
  }
};

export default meta;

export const Default = {
  args: {
    variant: "serif-preset-5",
    children: "Text",
  },
  render: (args) => <Text {...args} />,
};