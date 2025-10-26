import PaymentForm from '../PaymentForm'

export default function PaymentFormExample() {
  return (
    <div className="max-w-lg mx-auto">
      <PaymentForm
        amount={29}
        sessionType="ai"
        onSuccess={() => console.log('Payment successful')}
      />
    </div>
  )
}
