// Body markup for a job listing (description + requirements + responsibilities
// + skills tags). Pure presentational — extracted so JobDetail.jsx stays thin.
export default function JobDetailBody({ job }) {
  return (
    <>
      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Description</h3>
        <p>{job.description}</p>
      </div>

      {!!job.requirements?.length && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Requirements</h3>
          <ul>{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      )}

      {!!job.responsibilities?.length && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Responsibilities</h3>
          <ul>{job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      )}

      {!!job.skills?.length && (
        <div className="tag-row">
          {job.skills.map((s) => <span className="tag" key={s}>{s}</span>)}
        </div>
      )}
    </>
  );
}
