import { Modal, Form, Input, Select, InputNumber, Button } from 'antd';
type AddPointFormValues = {
  name: string;
  type: string;
  longitude: number;
  latitude: number;
  description?: string;
};

interface AddPointModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: AddPointFormValues) => void;
}

export default function AddPointModal({
  open,
  onClose,
  onSubmit,
}: AddPointModalProps) {
  const [form] = Form.useForm<AddPointFormValues>();

  const handleFinish = (values: AddPointFormValues) => {
    onSubmit(values);
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      open={open}
      title="Добавить объект"
      onCancel={onClose}
      footer={null}
      destroyOnHidden={true}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{
          longitude: 37.709,
          latitude: 55.811,
        }}
      >
        <Form.Item
          label="Название"
          name="name"
          rules={[{ required: true, message: 'Введите название' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Тип"
          name="type"
          rules={[{ required: true, message: 'Выберите тип' }]}
        >
          <Select
            options={[
              { value: 'metro', label: 'Метро' },
              { value: 'mcd', label: 'МЦД' },
              { value: 'mck', label: 'МЦК' },
              { value: 'busTramStop', label: 'Наземный транспорт' },
            ]}
          />
        </Form.Item>

        <Form.Item
          label="Долгота"
          name="longitude"
          rules={[{ required: true }]}
        >
          <InputNumber style={{ width: '100%' }}
            min="36.8"
            max="38.4"
            step="0.001" />
        </Form.Item>

        <Form.Item
          label="Широта"
          name="latitude"
          rules={[{ required: true }]}
        >
          <InputNumber style={{ width: '100%' }}
            min="55.1"
            max="56.0"
            step="0.001" />
        </Form.Item>

        <Form.Item
          label="Описание"
          name="description"
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Добавить
        </Button>
      </Form>
    </Modal>
  );
}