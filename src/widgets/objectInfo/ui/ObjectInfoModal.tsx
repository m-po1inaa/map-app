import { Modal, Descriptions } from 'antd';
import type { GeoFeature } from '../../../shared/model/types/geo';


export default function ObjectInfoModal({ object, onClose }: { object: GeoFeature | null, onClose: () => void }) {
  return (
    <Modal
      open={!!object}
      title="Информация об объекте"
      footer={null}
      onCancel={onClose}
      width={900}
    >
      {object && (
        <Descriptions
          column={1}
          bordered
          size="small"
          style={{ overflow: 'auto', maxHeight: '80vh' }}>
          {Object.entries(object.properties || {}).map(
            ([key, value]) => (
              <Descriptions.Item key={key} label={key}>
                {String(value)}
              </Descriptions.Item>
            )
          )}
        </Descriptions>
      )}
    </Modal>
  );
}