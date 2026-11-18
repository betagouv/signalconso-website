import React from 'react'
import {useAnalyticContext} from '../../analytic/AnalyticContext'
import {ConsumerShareReviewEventActions, EventCategories} from '../../analytic/analytic'

interface XShareButtonProps {
  step: 'Reponse' | 'Engagement'
}

const shareText = "Merci à @SignalConso @Dgccrf de m'avoir aidé à résoudre mon litige !"

const XShareButton = ({step}: XShareButtonProps) => {
  const _analytic = useAnalyticContext()
  const url = `https://x.com/intent/post?text=${encodeURIComponent(shareText)}`

  const eventCategorie = step === 'Reponse' ? EventCategories.consumerReview : EventCategories.consumerEngagementReview

  return (
    <div>
      <a
        style={{
          background: '#000000',
          borderRadius: '20px',
          color: 'white',
          cursor: 'pointer',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontSize: '14px',
          fontWeight: 'bold',
          lineHeight: '0.9',
          outline: 'none',
          padding: '0.5em 0.75em',
          textDecoration: 'none',
          marginRight: '10px',
          display: 'flex',
        }}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title="Partager sur X - nouvelle fenêtre"
        onClick={() => _analytic.trackEvent(eventCategorie, ConsumerShareReviewEventActions.twitter)}
      >
        <svg
          viewBox="0 0 24 24"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          style={{
            width: '12px',
            height: '12px',
            fill: 'white',
            marginRight: '4px',
            verticalAlign: 'middle',
          }}
        >
          <path d="M18.2048 2.25H21.5128L14.2858 10.51L22.7878 21.75H16.1308L10.9168 14.933L4.95084 21.75H1.64084L9.37084 12.915L1.21484 2.25H8.04084L12.7538 8.481L18.2048 2.25ZM17.0438 19.77H18.8768L7.04484 4.126H5.07784L17.0438 19.77Z" />
        </svg>
        <span>Partager</span>
      </a>
    </div>
  )
}

export default XShareButton
