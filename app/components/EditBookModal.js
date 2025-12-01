"use client";
import { Modal, Form, Input, InputNumber } from "antd";
import { useEffect } from "react";

export default function EditBookModal({ open, onClose, book, onSave }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (book && open) {
      form.setFieldsValue({
        title: book.title,
        description: book.description,
        price: book.price,
      });
    }
  }, [book, open]);

  function handleSave() {
    form.validateFields().then((values) => {
      onSave({ ...book, ...values });
      onClose();
    });
  }

  return (
    <Modal title="Edit Book" open={open} onOk={handleSave} onCancel={onClose}>
      <Form layout="vertical" form={form}>
        <Form.Item name="title" label="Title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <Input.TextArea rows={4} />
        </Form.Item>

        <Form.Item name="price" label="Price">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
