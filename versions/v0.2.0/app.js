(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const canvas = $("renderCanvas");
  const loadError = $("loadError");
  const startOverlay = $("startOverlay");
  const messageBar = $("messageBar");

  const fail = (message) => {
    loadError.textContent = message;
    $("flightStatus").textContent = "ОШИБКА ЗАГРУЗКИ";
  };

  if (!window.BABYLON) {
    fail("Не загрузился 3D-движок. Проверь подключение к интернету и обнови страницу.");
    return;
  }

  const B = window.BABYLON;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const radians = (degrees) => degrees * Math.PI / 180;
  const degrees = (radiansValue) => radiansValue * 180 / Math.PI;
  const format = (value, digits = 0) => Number.isFinite(value) ? value.toFixed(digits) : "—";

  let engine;
  let scene;
  try {
    engine = new B.Engine(canvas, true, {
      preserveDrawingBuffer: false,
      stencil: true,
      adaptToDeviceRatio: true,
      powerPreference: "high-performance"
    });
    scene = new B.Scene(engine);
  } catch (error) {
    fail("WebGL не удалось запустить: " + error.message);
    return;
  }

  scene.clearColor = new B.Color4(0.58, 0.78, 0.91, 1);
  scene.fogMode = B.Scene.FOGMODE_EXP2;
  scene.fogDensity = 0.00017;
  scene.fogColor = new B.Color3(0.58, 0.78, 0.91);
  scene.ambientColor = new B.Color3(0.36, 0.36, 0.34);

  const hemi = new B.HemisphericLight("sky-light", new B.Vector3(0, 1, 0), scene);
  hemi.intensity = 0.78;
  hemi.groundColor = new B.Color3(0.30, 0.28, 0.23);
  const sun = new B.DirectionalLight("late-afternoon-sun", new B.Vector3(-0.45, -1, 0.22), scene);
  sun.position = new B.Vector3(-350, 850, -250);
  sun.intensity = 1.05;

  function mat(name, hex, specular = 0.18) {
    const m = new B.StandardMaterial(name, scene);
    m.diffuseColor = B.Color3.FromHexString(hex);
    m.specularColor = new B.Color3(specular, specular, specular);
    m.specularPower = 28;
    return m;
  }

  const red = mat("richthofen-red", "#9c2028", 0.24);
  const redLight = mat("upper-wing-red", "#b32b30", 0.2);
  const redDark = mat("dark-red", "#641b20", 0.18);
  const fabric = mat("linen-fabric", "#d0c4a6", 0.12);
  const wood = mat("varnished-wood", "#76543a", 0.28);
  const woodLight = mat("wood-edge", "#a17b50", 0.22);
  const metal = mat("aged-metal", "#6b7070", 0.55);
  const darkMetal = mat("dark-metal", "#252a2a", 0.35);
  const leather = mat("cockpit-leather", "#342a22", 0.12);
  const glass = mat("instrument-glass", "#b6c4bc", 0.45);
  const crossMat = mat("iron-cross", "#eee8dc", 0.08);

  const groundMat = mat("fields", "#63704e", 0.02);
  const ground = B.MeshBuilder.CreateGround("landscape", { width: 9000, height: 9000, subdivisions: 45 }, scene);
  ground.position.y = -5;
  ground.material = groundMat;
  ground.receiveShadows = true;

  const fieldColors = ["#727650", "#5e6b49", "#817b52", "#66784f"];
  for (let i = 0; i < 18; i++) {
    const patch = B.MeshBuilder.CreateGround("field-" + i, {
      width: 250 + (i % 4) * 95,
      height: 180 + (i % 5) * 70
    }, scene);
    patch.position.set(((i * 673) % 3800) - 1900, -4.8, ((i * 947) % 3800) - 1900);
    patch.rotation.y = (i * 0.37) % Math.PI;
    patch.material = mat("field-material-" + i, fieldColors[i % fieldColors.length], 0.01);
  }

  function cloudCluster(x, y, z, scale) {
    const cluster = new B.TransformNode("cloud-cluster", scene);
    cluster.position.set(x, y, z);
    const cloudMat = new B.StandardMaterial("cloud-mat-" + x + "-" + z, scene);
    cloudMat.diffuseColor = new B.Color3(0.93, 0.95, 0.94);
    cloudMat.emissiveColor = new B.Color3(0.12, 0.14, 0.15);
    cloudMat.alpha = 0.82;
    cloudMat.specularColor = B.Color3.Black();
    for (let j = 0; j < 5; j++) {
      const puff = B.MeshBuilder.CreateSphere("cloud-puff", { segments: 10, diameter: 1 }, scene);
      puff.parent = cluster;
      puff.position.set((j - 2) * 0.42, Math.sin(j * 1.4) * 0.12, Math.cos(j * 2.1) * 0.12);
      puff.scaling.set(scale * (0.8 + (j % 3) * 0.16), scale * 0.24, scale * (0.35 + (j % 2) * 0.12));
      puff.material = cloudMat;
    }
  }
  [
    [-1050, 780, 1500, 100], [1100, 950, 900, 125], [1650, 720, -900, 90],
    [-1800, 850, -600, 130], [500, 1050, -1800, 115], [-500, 670, 2300, 80],
    [2400, 900, 1700, 115], [-2600, 980, 1000, 135], [300, 760, 2800, 95]
  ].forEach((p) => cloudCluster(...p));

  const aircraft = new B.TransformNode("fokker-dr1-root", scene);

  function box(name, width, height, depth, position, material, parent = aircraft) {
    const mesh = B.MeshBuilder.CreateBox(name, { width, height, depth }, scene);
    mesh.parent = parent;
    mesh.position.copyFrom(position);
    mesh.material = material;
    mesh.receiveShadows = true;
    return mesh;
  }
  function sphere(name, scale, position, material, parent = aircraft) {
    const mesh = B.MeshBuilder.CreateSphere(name, { segments: 16, diameter: 1 }, scene);
    mesh.parent = parent;
    mesh.position.copyFrom(position);
    mesh.scaling.copyFrom(scale);
    mesh.material = material;
    return mesh;
  }
  function cylinder(name, diameter, height, position, material, parent = aircraft) {
    const mesh = B.MeshBuilder.CreateCylinder(name, { diameter, height, tessellation: 12 }, scene);
    mesh.parent = parent;
    mesh.position.copyFrom(position);
    mesh.material = material;
    return mesh;
  }
  function tube(name, points, radius, material, parent = aircraft) {
    const mesh = B.MeshBuilder.CreateTube(name, { path: points, radius, tessellation: 6 }, scene);
    mesh.parent = parent;
    mesh.material = material;
    return mesh;
  }

  // Tapered fabric-covered fuselage, with the nose toward local +Z.
  sphere("fuselage-main", new B.Vector3(0.30, 0.31, 2.78), new B.Vector3(0, -0.01, -0.02), red);
  sphere("nose-cowling", new B.Vector3(0.39, 0.39, 0.52), new B.Vector3(0, 0.02, 2.30), metal);
  cylinder("rotary-engine-front", 0.66, 0.30, new B.Vector3(0, 0.02, 2.52), darkMetal).rotation.x = Math.PI / 2;
  cylinder("engine-rim", 0.70, 0.055, new B.Vector3(0, 0.02, 2.70), metal).rotation.x = Math.PI / 2;
  sphere("spinner", new B.Vector3(0.19, 0.19, 0.28), new B.Vector3(0, 0.02, 2.86), redDark);

  // Nine stylised rotary cylinders around the front ring.
  for (let i = 0; i < 9; i++) {
    const a = i * Math.PI * 2 / 9;
    const c = cylinder("rotary-cylinder-" + i, 0.105, 0.34,
      new B.Vector3(Math.cos(a) * 0.245, 0.02 + Math.sin(a) * 0.245, 2.48), metal);
    c.rotation.z = -a;
    c.rotation.x = Math.PI / 2;
  }

  const propeller = new B.TransformNode("propeller-rotor", scene);
  propeller.parent = aircraft;
  propeller.position.set(0, 0.02, 3.02);
  const blade1 = box("propeller-blade-a", 0.14, 1.27, 0.055, new B.Vector3(0, 0.63, 0), wood, propeller);
  const blade2 = box("propeller-blade-b", 0.14, 1.27, 0.055, new B.Vector3(0, -0.63, 0), wood, propeller);
  blade1.rotation.z = -0.08;
  blade2.rotation.z = -0.08;
  cylinder("propeller-hub", 0.24, 0.13, new B.Vector3(0, 0, 0), metal, propeller).rotation.x = Math.PI / 2;

  // Three staggered wings: upper, centre, lower.
  const wingDefs = [
    { name: "top", span: 7.20, y: 0.82, z: 0.15, chord: 1.00, material: redLight },
    { name: "middle", span: 6.22, y: 0.18, z: 0.00, chord: 0.96, material: red },
    { name: "bottom", span: 5.70, y: -0.43, z: -0.16, chord: 0.92, material: redDark }
  ];
  wingDefs.forEach((w) => {
    box("wing-" + w.name, w.span, 0.085, w.chord, new B.Vector3(0, w.y, w.z), w.material);
    const ribCount = Math.floor(w.span / 0.34);
    for (let i = 0; i <= ribCount; i++) {
      const x = -w.span / 2 + i * w.span / ribCount;
      box("rib-" + w.name + "-" + i, 0.018, 0.018, w.chord * 0.94,
        new B.Vector3(x, w.y + 0.051, w.z), woodLight);
    }
    box("leading-edge-" + w.name, w.span, 0.045, 0.055,
      new B.Vector3(0, w.y + 0.018, w.z + w.chord * 0.46), wood);
    box("trailing-edge-" + w.name, w.span, 0.03, 0.035,
      new B.Vector3(0, w.y + 0.018, w.z - w.chord * 0.46), woodLight);
  });

  // Interplane struts and visible bracing.
  for (const x of [-1.92, 1.92]) {
    for (const pair of [[0.82, 0.18], [0.18, -0.43]]) {
      const post = cylinder("interplane-strut", 0.065, Math.abs(pair[0] - pair[1]),
        new B.Vector3(x, (pair[0] + pair[1]) / 2, 0.03), wood);
      post.scaling.x = 0.78;
    }
  }
  for (const x of [-2.3, 2.3]) {
    tube("wing-bracing", [
      new B.Vector3(x, 0.82, -0.30),
      new B.Vector3(x * 0.9, -0.43, 0.35)
    ], 0.012, metal);
    tube("wing-bracing-cross", [
      new B.Vector3(x, 0.18, 0.36),
      new B.Vector3(x * 0.92, 0.82, -0.30)
    ], 0.010, metal);
  }

  // Iron-cross style German markings on the visible upper wing.
  for (const x of [-2.45, 2.45]) {
    box("cross-long-" + x, 0.34, 0.012, 0.82, new B.Vector3(x, 0.874, 0.15), crossMat);
    box("cross-short-" + x, 0.82, 0.012, 0.24, new B.Vector3(x, 0.877, 0.15), crossMat);
    box("cross-centre-" + x, 0.22, 0.014, 0.56, new B.Vector3(x, 0.881, 0.15), darkMetal);
  }

  // Tail surfaces.
  box("horizontal-tail", 2.12, 0.065, 0.55, new B.Vector3(0, 0.12, -2.43), fabric);
  box("vertical-tail", 0.09, 0.70, 0.52, new B.Vector3(0, 0.44, -2.43), red);
  const elevatorPivot = new B.TransformNode("elevator-pivot", scene);
  elevatorPivot.parent = aircraft;
  elevatorPivot.position.set(0, 0.12, -2.65);
  box("elevator-surface", 1.92, 0.045, 0.26, new B.Vector3(0, 0, -0.08), redDark, elevatorPivot);
  const rudderPivot = new B.TransformNode("rudder-pivot", scene);
  rudderPivot.parent = aircraft;
  rudderPivot.position.set(0, 0.48, -2.68);
  box("rudder-surface", 0.055, 0.58, 0.24, new B.Vector3(0, 0, -0.07), redDark, rudderPivot);

  // Upper-wing ailerons only.
  const leftAileron = new B.TransformNode("left-upper-aileron", scene);
  leftAileron.parent = aircraft;
  leftAileron.position.set(-2.30, 0.84, -0.30);
  box("left-aileron-surface", 2.05, 0.045, 0.24, new B.Vector3(-0.08, 0, -0.02), redDark, leftAileron);
  const rightAileron = new B.TransformNode("right-upper-aileron", scene);
  rightAileron.parent = aircraft;
  rightAileron.position.set(2.30, 0.84, -0.30);
  box("right-aileron-surface", 2.05, 0.045, 0.24, new B.Vector3(0.08, 0, -0.02), redDark, rightAileron);

  // Landing gear, wheels, cockpit and gun barrels.
  box("landing-gear-axle", 1.95, 0.07, 0.08, new B.Vector3(0, -0.58, 1.32), metal);
  for (const x of [-0.88, 0.88]) {
    const wheel = cylinder("wheel", 0.56, 0.15, new B.Vector3(x, -0.72, 1.34), darkMetal);
    wheel.rotation.z = Math.PI / 2;
    cylinder("wheel-hub", 0.21, 0.17, new B.Vector3(x, -0.72, 1.34), metal).rotation.z = Math.PI / 2;
    tube("gear-leg", [
      new B.Vector3(x * 0.42, -0.15, 1.25),
      new B.Vector3(x, -0.71, 1.34)
    ], 0.045, wood);
  }
  tube("tail-skid", [
    new B.Vector3(0, -0.28, -2.28),
    new B.Vector3(0, -0.70, -2.78),
    new B.Vector3(0, -0.74, -2.98)
  ], 0.055, wood);

  sphere("cockpit-coaming", new B.Vector3(0.34, 0.12, 0.56), new B.Vector3(0, 0.18, 0.20), wood);
  box("cockpit-seat", 0.46, 0.12, 0.42, new B.Vector3(0, -0.19, -0.28), leather);
  box("instrument-panel", 0.91, 0.36, 0.09, new B.Vector3(0, -0.33, 0.82), wood);
  box("panel-face", 0.83, 0.29, 0.025, new B.Vector3(0, -0.33, 0.88), darkMetal);
  for (const x of [-0.27, 0, 0.27]) {
    const gauge = cylinder("cockpit-gauge", 0.16, 0.035, new B.Vector3(x, -0.32, 0.91), glass);
    gauge.rotation.x = Math.PI / 2;
    const needle = box("gauge-needle", 0.012, 0.012, 0.075, new B.Vector3(x, -0.32, 0.934), crossMat);
    needle.rotation.y = x * 1.7;
  }

  const throttlePivot = new B.TransformNode("power-lever-pivot", scene);
  throttlePivot.parent = aircraft;
  throttlePivot.position.set(0.36, -0.13, 0.55);
  cylinder("power-lever-rod", 0.035, 0.42, new B.Vector3(0, 0.20, 0), metal, throttlePivot);
  sphere("power-lever-grip", new B.Vector3(0.08, 0.07, 0.08), new B.Vector3(0, 0.42, 0), wood, throttlePivot);

  for (const x of [-0.15, 0.15]) {
    const gun = cylinder("spandau-gun-barrel", 0.045, 2.05, new B.Vector3(x, 0.36, 1.55), darkMetal);
    gun.rotation.x = Math.PI / 2;
  }

  // Flight cameras.
  const cockpitCamera = new B.UniversalCamera("pilot-view", new B.Vector3(0, 0.20, 0.10), scene);
  cockpitCamera.parent = aircraft;
  cockpitCamera.minZ = 0.05;
  cockpitCamera.fov = 0.93;
  cockpitCamera.rotation.x = radians(-1.5);

  const chaseCamera = new B.UniversalCamera("external-view", new B.Vector3(0, 545, -18), scene);
  chaseCamera.minZ = 0.1;
  chaseCamera.fov = 0.88;
  scene.activeCamera = cockpitCamera;

  const wingArea = 18.70;
  const aircraftMass = 590;
  const gravity = 9.81;
  const enginePowerW = 82000;
  const rotorInertia = 0.25; // provisional tuning value; no verified Ur.II inertia source
  const propDiameter = 2.62; // preliminary reference value, not a verified 425/17 prop drawing
  const initialState = () => ({
    position: new B.Vector3(0, 555, 0),
    velocity: new B.Vector3(0, 0, 38),
    orientation: B.Quaternion.RotationAxis(B.Axis.X, radians(-4.2)),
    angularVelocity: new B.Vector3(0, 0, 0), // local pitch, yaw, roll rates
    throttle: 0.74,
    mixture: 0.88,
    rpm: 930,
    fuel: 52,
    ignition: true,
    paused: true,
    started: false,
    crashed: false,
    cameraMode: "cockpit",
    acceleration: new B.Vector3(0, 0, 0),
    loadFactor: 1
  });
  let sim = initialState();
  const pressed = new Set();
  let messageTimer = 0;

  function showMessage(text) {
    messageBar.textContent = text;
    messageBar.classList.add("visible");
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => messageBar.classList.remove("visible"), 2200);
  }

  function syncAircraft() {
    aircraft.position.copyFrom(sim.position);
    aircraft.rotationQuaternion.copyFrom(sim.orientation);
  }

  function setCameraMode(mode) {
    sim.cameraMode = mode;
    if (mode === "cockpit") {
      scene.activeCamera = cockpitCamera;
      $("cameraButton").textContent = "КАМЕРА: КАБИНА";
      showMessage("ВИД ИЗ КАБИНЫ");
    } else {
      scene.activeCamera = chaseCamera;
      $("cameraButton").textContent = "КАМЕРА: СНАРУЖИ";
      showMessage("ВНЕШНЯЯ КАМЕРА");
    }
  }

  function changeThrottle(delta) {
    sim.throttle = clamp(sim.throttle + delta, 0, 1);
    updateHud();
  }
  function changeMixture(delta) {
    sim.mixture = clamp(sim.mixture + delta, 0, 1);
    updateHud();
  }

  function readControls() {
    return {
      pitch: (pressed.has("KeyW") ? 1 : 0) - (pressed.has("KeyS") ? 1 : 0),
      roll: (pressed.has("KeyD") ? 1 : 0) - (pressed.has("KeyA") ? 1 : 0),
      yaw: (pressed.has("KeyE") ? 1 : 0) - (pressed.has("KeyQ") ? 1 : 0)
    };
  }

  function physicsStep(dt) {
    if (sim.crashed) return;
    const q = sim.orientation;
    const inverseQ = q.conjugate();
    const windWorld = new B.Vector3(0.8, 0, -0.4);
    const airVelocityWorld = sim.velocity.subtract(windWorld);
    const airVelocityBody = B.Vector3.TransformNormal(airVelocityWorld, inverseQ);
    const airspeed = Math.max(0.1, airVelocityBody.length());
    const density = 1.225 * Math.exp(-Math.max(0, sim.position.y) / 8500);
    const dynamicPressure = 0.5 * density * airspeed * airspeed;
    const alpha = Math.atan2(-airVelocityBody.y, Math.max(0.1, airVelocityBody.z));
    const beta = Math.asin(clamp(airVelocityBody.x / airspeed, -1, 1));
    const alphaAbs = Math.abs(alpha);

    // Simplified three-wing aggregate polar. Interference is represented by a
    // calibrated efficiency factor until reliable panel polars are available.
    let cl = 5.0 * alpha * 0.90;
    let stallDrag = 0;
    if (alphaAbs > radians(15)) {
      const sign = Math.sign(alpha) || 1;
      const beyond = alphaAbs - radians(15);
      cl = sign * Math.max(0.28, 1.05 - beyond * 2.0);
      stallDrag = Math.min(0.95, beyond * 3.1);
    }
    cl = clamp(cl, -0.95, 1.18);
    const cd = 0.055 + 0.055 * cl * cl + stallDrag;
    const qS = dynamicPressure * wingArea;
    const lift = qS * cl;
    const drag = qS * cd;
    const flowDir = airVelocityBody.scale(1 / airspeed);
    const liftDir = B.Vector3.Cross(flowDir, B.Axis.X).normalize();
    const aeroForceBody = liftDir.scale(lift)
      .add(flowDir.scale(-drag))
      .add(new B.Vector3(-beta * qS * 0.46, 0, 0));

    const altitude = Math.max(0, sim.position.y);
    const optimumMixture = clamp(0.94 - altitude / 12000 * 0.34, 0.57, 0.94);
    const mixtureEfficiency = clamp(1 - Math.abs(sim.mixture - optimumMixture) * 0.78, 0.42, 1);
    const engineRunning = sim.ignition && sim.fuel > 0;
    const targetRpm = engineRunning ? 470 + 650 * sim.throttle * mixtureEfficiency : 0;
    const rpmTimeConstant = engineRunning ? 1.55 : 2.2;
    sim.rpm += (targetRpm - sim.rpm) * Math.min(1, dt / rpmTimeConstant);
    const rpmRatio = clamp(sim.rpm / 1120, 0, 1.15);
    const powerFraction = engineRunning ? (0.12 + 0.88 * sim.throttle) * mixtureEfficiency * rpmRatio : 0;
    const shaftPower = enginePowerW * powerFraction;
    const propEfficiency = 0.70;
    const thrust = clamp(shaftPower * propEfficiency / Math.max(airspeed, 16), 0, 2450);
    const propTorque = sim.rpm > 80 ? shaftPower / (sim.rpm * 2 * Math.PI / 60) : 0;

    const totalForceBody = aeroForceBody.add(new B.Vector3(0, 0, thrust));
    const totalForceWorld = B.Vector3.TransformNormal(totalForceBody, q)
      .add(new B.Vector3(0, -aircraftMass * gravity, 0));
    const acceleration = totalForceWorld.scale(1 / aircraftMass);
    sim.velocity.addInPlace(acceleration.scale(dt));
    sim.position.addInPlace(sim.velocity.scale(dt));
    sim.acceleration.copyFrom(acceleration);

    const controls = readControls();
    const controlEffect = clamp(airspeed / 30, 0.16, 1.28);
    const pitchDamping = 440;
    const yawDamping = 260;
    const rollDamping = 310;
    const pitchMoment = -controls.pitch * 640 * controlEffect - sim.angularVelocity.x * pitchDamping - alpha * 270;
    const yawMoment = controls.yaw * 260 * controlEffect - sim.angularVelocity.y * yawDamping - beta * 210;
    const rollMoment = -controls.roll * 510 * controlEffect - sim.angularVelocity.z * rollDamping;

    // Approximate rotor gyroscopic coupling. Rotor inertia and direction are
    // intentionally provisional and called out in the research specification.
    const rotorOmega = sim.rpm * 2 * Math.PI / 60;
    const rotorH = rotorInertia * rotorOmega;
    const gyroX = -sim.angularVelocity.y * rotorH;
    const gyroY = sim.angularVelocity.x * rotorH;
    const inertiaPitch = 720;
    const inertiaYaw = 900;
    const inertiaRoll = 560;
    sim.angularVelocity.x += (pitchMoment + gyroX) / inertiaPitch * dt;
    sim.angularVelocity.y += (yawMoment + gyroY) / inertiaYaw * dt;
    sim.angularVelocity.z += rollMoment / inertiaRoll * dt;

    const angularDelta = B.Quaternion.RotationYawPitchRoll(
      sim.angularVelocity.y * dt,
      sim.angularVelocity.x * dt,
      sim.angularVelocity.z * dt
    );
    sim.orientation = sim.orientation.multiply(angularDelta);
    sim.orientation.normalize();

    sim.fuel = Math.max(0, sim.fuel - 0.0085 * powerFraction * dt);
    if (sim.fuel <= 0 && sim.ignition) {
      sim.ignition = false;
      showMessage("ТОПЛИВО ЗАКОНЧИЛОСЬ — ДВИГАТЕЛЬ ОСТАНОВЛЕН");
    }

    sim.loadFactor = clamp(lift / (aircraftMass * gravity), -1.5, 4.5);
    if (sim.position.y <= 8) {
      sim.position.y = 8;
      sim.crashed = true;
      sim.paused = true;
      $("flightStatus").textContent = "ПОЛЁТ ЗАВЕРШЁН";
      showMessage("НИЖНЯЯ ГРАНИЦА ПОЛЁТА — НАЖМИ ПЕРЕЗАПУСК");
    }
  }

  function updateVisuals(dt) {
    syncAircraft();
    const rpmSpeed = sim.rpm * 2 * Math.PI / 60;
    propeller.rotation.z += rpmSpeed * dt;
    const controls = readControls();
    leftAileron.rotation.x = controls.roll * 0.24;
    rightAileron.rotation.x = -controls.roll * 0.24;
    elevatorPivot.rotation.x = controls.pitch * 0.22;
    rudderPivot.rotation.y = controls.yaw * 0.26;
    throttlePivot.rotation.x = (sim.throttle - 0.5) * 1.15;

    const offset = B.Vector3.TransformNormal(new B.Vector3(0, 3.2, -15.5), sim.orientation);
    chaseCamera.position.copyFrom(sim.position.add(offset));
    const forward = B.Vector3.TransformNormal(new B.Vector3(0, 0, 4), sim.orientation);
    chaseCamera.setTarget(sim.position.add(forward));
  }

  function updateHud() {
    const speed = sim.velocity.length() * 3.6;
    const forward = B.Vector3.TransformNormal(B.Axis.Z, sim.orientation);
    const heading = (degrees(Math.atan2(forward.x, forward.z)) + 360) % 360;
    const pitch = degrees(Math.atan2(forward.y, Math.sqrt(forward.x * forward.x + forward.z * forward.z)));
    const right = B.Vector3.TransformNormal(B.Axis.X, sim.orientation);
    const bank = degrees(Math.atan2(right.y, Math.sqrt(right.x * right.x + right.z * right.z)));
    $("airspeed").textContent = format(speed);
    $("altitude").textContent = format(sim.position.y);
    $("verticalSpeed").textContent = (sim.velocity.y >= 0 ? "+" : "") + format(sim.velocity.y, 1);
    $("heading").textContent = format(heading, 0).padStart(3, "0");
    $("rpm").textContent = format(sim.rpm);
    $("fuel").textContent = format(sim.fuel, 1);
    $("throttleValue").textContent = format(sim.throttle * 100) + "%";
    $("mixtureValue").textContent = format(sim.mixture * 100) + "%";
    $("throttleMeter").style.width = (sim.throttle * 100) + "%";
    $("mixtureMeter").style.width = (sim.mixture * 100) + "%";
    $("leverFill").style.width = (sim.throttle * 100) + "%";
    $("pitchValue").textContent = (pitch >= 0 ? "+" : "") + format(pitch, 1) + "°";
    $("bankValue").textContent = (bank >= 0 ? "+" : "") + format(bank, 1) + "°";
    $("gValue").textContent = format(sim.loadFactor, 2) + " G";
    const running = sim.ignition && sim.fuel > 0 && sim.rpm > 200;
    $("engineLamp").parentElement.classList.toggle("off", !running);
    $("engineState").textContent = running ? "ДВИГАТЕЛЬ РАБОТАЕТ" : "ДВИГАТЕЛЬ ОСТАНОВЛЕН";
    $("flightStatus").textContent = sim.crashed ? "ПОЛЁТ ЗАВЕРШЁН" : sim.paused ? (sim.started ? "ПАУЗА" : "ГОТОВ К ПОЛЁТУ") : "ПОЛЁТ";
    $("pauseButton").textContent = sim.paused ? "▶" : "Ⅱ";
  }

  function resetFlight(startImmediately = false) {
    sim = initialState();
    pressed.clear();
    syncAircraft();
    setCameraMode("cockpit");
    sim.started = startImmediately;
    sim.paused = !startImmediately;
    if (startImmediately) {
      startOverlay.classList.add("hidden");
    } else {
      startOverlay.classList.remove("hidden");
    }
    updateHud();
  }

  function togglePause() {
    if (!sim.started || sim.crashed) return;
    sim.paused = !sim.paused;
    showMessage(sim.paused ? "ПАУЗА" : "ПОЛЁТ ПРОДОЛЖЕН");
    updateHud();
  }

  $("startButton").addEventListener("click", () => {
    sim.started = true;
    sim.paused = false;
    startOverlay.classList.add("hidden");
    $("flightStatus").textContent = "ПОЛЁТ";
    showMessage("СВОБОДНЫЙ ПОЛЁТ · FOKKER Dr.I");
  });
  $("pauseButton").addEventListener("click", togglePause);
  $("cameraButton").addEventListener("click", () => setCameraMode(sim.cameraMode === "cockpit" ? "chase" : "cockpit"));
  $("resetButton").addEventListener("click", () => resetFlight(true));
  $("throttleUp").addEventListener("click", () => changeThrottle(0.04));
  $("throttleDown").addEventListener("click", () => changeThrottle(-0.04));

  const handledKeys = new Set([
    "KeyW", "KeyS", "KeyA", "KeyD", "KeyQ", "KeyE", "KeyR", "KeyF", "KeyT", "KeyG",
    "KeyC", "KeyP", "KeyI", "Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"
  ]);
  window.addEventListener("keydown", (event) => {
    if (handledKeys.has(event.code)) event.preventDefault();
    if (event.repeat) {
      if (["KeyW", "KeyS", "KeyA", "KeyD", "KeyQ", "KeyE"].includes(event.code)) pressed.add(event.code);
      return;
    }
    if (event.code === "KeyR") changeThrottle(0.04);
    else if (event.code === "KeyF") changeThrottle(-0.04);
    else if (event.code === "KeyT") changeMixture(0.03);
    else if (event.code === "KeyG") changeMixture(-0.03);
    else if (event.code === "KeyC") setCameraMode(sim.cameraMode === "cockpit" ? "chase" : "cockpit");
    else if (event.code === "KeyP") togglePause();
    else if (event.code === "KeyI") {
      sim.ignition = !sim.ignition;
      showMessage(sim.ignition ? "ЗАЖИГАНИЕ ВКЛЮЧЕНО" : "ЗАЖИГАНИЕ ВЫКЛЮЧЕНО");
      updateHud();
    } else if (event.code === "Space" && sim.started) {
      sim.ignition = false;
      showMessage("ПРЕРЫВАНИЕ ЗАЖИГАНИЯ");
    }
    if (handledKeys.has(event.code)) pressed.add(event.code);
  });
  window.addEventListener("keyup", (event) => {
    pressed.delete(event.code);
    if (event.code === "Space" && sim.started && sim.fuel > 0) {
      sim.ignition = true;
      showMessage("ЗАЖИГАНИЕ ВОССТАНОВЛЕНО");
      updateHud();
    }
  });
  window.addEventListener("blur", () => pressed.clear());

  let previousTime = performance.now();
  let accumulator = 0;
  let hudClock = 0;
  const fixedDt = 1 / 120;

  engine.runRenderLoop(() => {
    const now = performance.now();
    const frameDt = Math.min(0.08, Math.max(0, (now - previousTime) / 1000));
    previousTime = now;

    if (!sim.paused && sim.started && !sim.crashed) {
      accumulator += frameDt;
      let steps = 0;
      while (accumulator >= fixedDt && steps < 12) {
        physicsStep(fixedDt);
        accumulator -= fixedDt;
        steps++;
      }
      if (steps === 12) accumulator = 0;
    } else {
      accumulator = 0;
    }

    updateVisuals(frameDt);
    hudClock += frameDt;
    if (hudClock >= 0.10) {
      updateHud();
      hudClock = 0;
    }
    scene.render();
  });

  window.addEventListener("resize", () => engine.resize());
  syncAircraft();
  updateHud();
  $("flightStatus").textContent = "ГОТОВ К ПОЛЁТУ";
})();
