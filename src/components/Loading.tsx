import { Spinner } from '@/components/ui/spinner';

function Loading() {
  return (
    <div className="flex justify-center items-center h-full">
      <Spinner />
    </div>
  );
}

export default Loading;
