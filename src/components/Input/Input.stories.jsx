import Input from './Input';

const meta = {
  component: Input,
};

export default meta;

export const Default = {
  args: {
    label: 'Change Label',
    name: 'name',
    value: 'Enter your text',
    onChange: () => {},
    hint: 'This is a hint text to help user.',
    placeholder: 'Enter your text',
    variant: 'default',
  },
};

export const Filled = {
  args: {
    label: 'Change Label',
    name: 'name',
    value: 'Enter your text',
    onChange: () => {},
    hint: 'This is a hint text to help user.',
    placeholder: 'Enter your text',
    variant: 'filled',
  },
};

export const Disabled = {
  args: {
    label: 'Change Label',
    name: 'name',
    value: 'Enter your text',
    onChange: () => {},
    hint: 'This is a hint text to help user.',
    placeholder: 'Enter your text',
    variant: 'disabled',
  },
};

export const Error = {
  args: {
    label: 'Change Label',
    name: 'name',
    value: 'Enter your text',
    onChange: () => {},
    hint: 'This is a hint text to help user.',
    placeholder: 'Enter your text',
    variant: 'error',
  },
};