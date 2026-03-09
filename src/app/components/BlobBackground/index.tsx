export default function BlobBackground() {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-overlay blur-3xl animate-pulse top-10 left-10" />
            <div className="absolute w-96 h-96 bg-purple-600 rounded-full mix-blend-overlay blur-3xl animate-pulse bottom-10 right-10" />
        </div>
    );
}