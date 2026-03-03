import { Button } from 'antd';

type Props = {
  onAddClick: () => void;
};

export function Header({ onAddClick }: Props) {

  return (
    <header className="header">
      <Button
        type="primary"
        onClick={onAddClick}
      >
        Добавить объект
      </Button>
    </header>
  );
}