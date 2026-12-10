function Error({ message }: { message?: string }) {
  return (
    <div>
      <h4>Error: {message ?? 'Something went wrong.'}</h4>
    </div>
  );
}

export default Error;
