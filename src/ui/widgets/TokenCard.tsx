import { Card, CardBody, CardIcon, Detail } from '@/ui/components/Card';

export interface CardDetails {
  image: {
    url: string;
  };
  content: Detail;
  detail: Detail;
  children?: React.ReactNode;
}

function TokenCard(props: CardDetails) {
  return (
    <Card>
      <CardIcon>
        <div className="w-10 h-10">
          <img className="object-fit rounded-full" src={props.image.url} />
        </div>
      </CardIcon>
      <CardBody>
        <div className="flex justify-between card-main-content">
          <div className="content">
            <div className="text-tg-title text-lg">{props.content.title}</div>
            <div className="text-tg-subtitle text-base">{props.content.subtitle}</div>
          </div>
          <div className="text-end detail">
            <div className="text-tg-title text-lg">{props.detail.title}</div>
            <div className="text-tg-subtitle text-base">{props.detail.subtitle}</div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export default TokenCard;
