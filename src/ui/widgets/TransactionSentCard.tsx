import { cn } from '@/lib/utils';
import { Card, CardIcon, CardBody, Detail } from '@/ui/components/Card';

interface CardDetails {
  image: {
    url: string;
  };
  content: Detail;
  detail: Detail;
  children?: React.ReactNode;
}

export default function TransactionSent(props: CardDetails) {
  return (
    <Card>
      <CardIcon>
        <div className="w-12 h-12">
          <img className="object-fit rounded-full" src={props.image.url} />
        </div>
      </CardIcon>
      <CardBody>
        <div className="flex justify-between card-main-content">
          <div className="content">
            <p className="text-tg-title text-lg">{props.content.title}</p>
            <p className="text-tg-subtitle text-base">{props.content.subtitle}</p>
          </div>
          <div className={`text-end detail`}>
            <p className={cn('text-tg-title text-lg')}>{props.detail.title}</p>
            <p className={cn('text-tg-subtitle text-base')}>{props.detail.subtitle}</p>
          </div>
        </div>
        {props.children && <>{props.children}</>}
      </CardBody>
    </Card>
  );
}
