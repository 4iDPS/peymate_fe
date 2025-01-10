import { Card, CardIcon, CardBody, Detail } from '@/ui/components/Card';
import Typography from '@/ui/components/Typography';

export interface CardDetails {
  image: {
    url: string;
  };
  content: Detail;
  detail: Detail;
  address?: string;
  children?: React.ReactNode;
}

export default function TransactionReceived(props: CardDetails) {
  return (
    <Card>
      <CardIcon>
        <div className="w-12 h-12">
          <img
            className="w-full h-full object-cover rounded-full rounded-full"
            src={props.image.url}
          />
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
            <Typography tag="p" variant={'title'} className="text-right text-green">
              +{props.detail.title}
            </Typography>
            <Typography tag="p" variant={'subtitle'} className="text-right text-green">
              {props.detail.subtitle}
            </Typography>
          </div>
        </div>
        {props.children && <>{props.children}</>}
      </CardBody>
    </Card>
  );
}
