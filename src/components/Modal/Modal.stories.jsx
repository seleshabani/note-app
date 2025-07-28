import Modal from './Modal';
import Text from '@/components/Text'
import Button from '@/components/Button'
import React from 'react';
import Icon from '@/components/Icon'

const meta = {
  title: 'Components/Modal',
  component: Modal,
};

export default meta;

export const Default = {
  render: () => (
    <Modal>
      <Modal.Icon>
        <Icon name="icon-delete" size={40} color="red" />
      </Modal.Icon>
      <Modal.Content>
        <Text variant="serif-preset-5 ">Êtes-vous sûr de vouloir continuer ?</Text>
      </Modal.Content>
      <Modal.Actions>
        <Button variant="secondary" size="md" onClick={() => alert('Non')}>Non</Button>
        <Button variant="danger" size="lg" onClick={() => alert('Oui')}>Oui</Button>
      </Modal.Actions>
    </Modal>
  ),
};
 