interface ItemCountsProps {
  itemCounts: Record<string, number>
  leader: string
}

export default function ItemCounts({ itemCounts, leader }: ItemCountsProps) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Item Counts</h2>
      <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '10px' }}>
        {Object.keys(itemCounts).length === 0 ? (
          <p>No data yet</p>
        ) : (
          Object.entries(itemCounts).map(([item, count]) => (
            <div key={item} style={{ marginBottom: '5px' }}>
              {item}: {count} times
            </div>
          ))
        )}
        {leader && (
          <div style={{ marginTop: '10px', fontWeight: 'bold', color: '#28a745' }}>
            Leader: {leader}
          </div>
        )}
      </div>
    </div>
  )
}
