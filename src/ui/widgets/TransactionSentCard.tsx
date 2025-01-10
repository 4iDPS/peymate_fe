import { Card, CardIcon, CardBody, Detail } from '@/ui/components/Card';
import Typography from '@/ui/components/Typography';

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
            <Typography tag="p" variant={'title'} className="text-left">
              {props.content.title}
            </Typography>
            <Typography tag="p" variant={'subtitle'} className="text-left">
              {props.content.subtitle}
            </Typography>
          </div>
          <div className="text-end detail">
            <Typography tag="p" variant={'title'} className="text-right">
              -{props.detail.title} USDT
            </Typography>
            <Typography tag="p" variant={'subtitle'} className="text-right">
              {props.detail.subtitle}
            </Typography>
          </div>
        </div>
        {props.children && <>{props.children}</>}
      </CardBody>
    </Card>
  );
}
