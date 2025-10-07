interface Recommendation {
  item_id: string
  item_name: string
  timestamp: string
}

interface RecommendationsListProps {
  recommendations: Recommendation[]
}

export default function RecommendationsList({ recommendations }: RecommendationsListProps) {
  return (
    <div>
      <h2>Recent Recommendations</h2>
      <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '10px', minHeight: '200px' }}>
        {recommendations.length === 0 ? (
          <p>No recommendations yet. Start the simulation to see results.</p>
        ) : (
          recommendations.map((rec, index) => (
            <div key={index} style={{ 
              padding: '8px', 
              borderBottom: index < recommendations.length - 1 ? '1px solid #eee' : 'none',
              fontSize: '14px'
            }}>
              <strong>{rec.item_name}</strong> (ID: {rec.item_id}) - {new Date(rec.timestamp).toLocaleTimeString()}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
