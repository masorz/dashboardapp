import { lusitana } from "@/app/ui/fonts";

export default function Page() {
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Ukraine</h1>
      </div>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
          <div className="flex p-4">
            <div className="flex items-center justify-center rounded-md bg-blue-600 p-3">
              <span className="text-2xl text-white">🇺🇦</span>
            </div>
            <div className="ml-4">
              <p className="text-xl font-medium text-gray-900">
                Slava Ukraini!
              </p>
              <p className="text-gray-500">Glory to Ukraine!</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
          <div className="flex p-4">
            <div className="flex items-center justify-center rounded-md bg-yellow-500 p-3">
              <span className="text-2xl text-white">💙</span>
            </div>
            <div className="ml-4">
              <p className="text-xl font-medium text-gray-900">
                Heroiam Slava!
              </p>
              <p className="text-gray-500">Glory to the Heroes!</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <div className="rounded-xl bg-gray-50 p-6">
          <h2 className={`${lusitana.className} mb-4 text-xl text-gray-900`}>
            Ukraine Dashboard
          </h2>
          <p className="text-gray-600 leading-6">
            This is a dedicated page for Ukraine-related content in your
            dashboard. You can add statistics, updates, or any Ukraine-specific
            features here.
          </p>
        </div>
      </div>
    </div>
  );
}
