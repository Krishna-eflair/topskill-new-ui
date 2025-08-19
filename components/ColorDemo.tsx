
const ColorDemo = () => {
  return (
    <div className="p-8 space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">
          Topskill Brand Colors
        </h1>
        <p className="text-lg text-foreground">
          Colors extracted from the Topskill logo
        </p>
      </div>

      {/* Primary Colors */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-primary">Primary Colors</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
            <div
              key={shade}
              className={`bg-primary-${shade} p-4 rounded-lg text-center`}
            >
              <div className="text-sm font-medium">
                {shade === 500 ? "Primary" : `Primary-${shade}`}
              </div>
              <div className="text-xs opacity-75">
                {shade === 500 ? "#336AEA" : `#${shade.toString().padStart(2, '0')}`}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Secondary Colors */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-secondary">Secondary Colors</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
            <div
              key={shade}
              className={`bg-secondary-${shade} p-4 rounded-lg text-center`}
            >
              <div className="text-sm font-medium">
                {shade === 500 ? "Secondary" : `Secondary-${shade}`}
              </div>
              <div className="text-xs opacity-75">
                {shade === 500 ? "#6366F1" : `#${shade.toString().padStart(2, '0')}`}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Usage Examples */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Usage Examples</h2>
        
        {/* Buttons */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors">
              Primary Button
            </button>
            <button className="bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary-600 transition-colors">
              Secondary Button
            </button>
            <button className="bg-accent text-accent-foreground px-6 py-2 rounded-lg hover:bg-accent-600 transition-colors">
              Accent Button
            </button>
            <button className="border border-primary text-primary px-6 py-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
              Outline Primary
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Cards</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-primary-50 border border-primary-200 p-6 rounded-lg">
              <h4 className="text-primary font-semibold mb-2">Primary Card</h4>
              <p className="text-foreground text-sm">
                This card uses primary color variations for a subtle background.
              </p>
            </div>
            <div className="bg-secondary-50 border border-secondary-200 p-6 rounded-lg">
              <h4 className="text-secondary font-semibold mb-2">Secondary Card</h4>
              <p className="text-foreground text-sm">
                This card uses secondary color variations for a subtle background.
              </p>
            </div>
            <div className="bg-accent-50 border border-accent-200 p-6 rounded-lg">
              <h4 className="text-accent font-semibold mb-2">Accent Card</h4>
              <p className="text-foreground text-sm">
                This card uses accent color variations for a subtle background.
              </p>
            </div>
          </div>
        </div>

        {/* Text Examples */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Text Colors</h3>
          <div className="space-y-2">
            <p className="text-primary font-medium">Primary text color</p>
            <p className="text-secondary font-medium">Secondary text color</p>
            <p className="text-accent font-medium">Accent text color</p>
            <p className="text-primary-600">Primary-600 text color</p>
            <p className="text-secondary-600">Secondary-600 text color</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorDemo; 