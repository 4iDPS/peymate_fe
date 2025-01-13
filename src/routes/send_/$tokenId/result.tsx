import { createFileRoute } from '@tanstack/react-router'

import TgBackButton from '@/ui/components/TgBackButton'
import SendTokenIdResult from '@/ui/pages/send/sendTokenIdResult'

export const Route = createFileRoute('/send_/$tokenId/result')({
  loader: async function loader({ params }) {
    return params
  },
  component: () => {
    return (
      <>
        <TgBackButton />
        <SendTokenIdResult />
      </>
    )
  },
})
