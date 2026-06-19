import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


const module = {};

const Ih = window.innerHeight;
const Iw = window.innerWidth;

module._cards = [];
module._running = false;
module._loader = new GLTFLoader();

// ajustes por arquivo quando o pivot do glb vem errado
module._modelConfig = {
    'm4a4_temukau__csgo_2.glb' : {
        scale : 1.75,
        rotation : { x : 0.12, y : Math.PI * 0.5, z : 0 },
        offset : { x : 0, y : -0.02, z : 0 },
    },
    'skeleton_knife.glb' : {
        scale : 2.1,
        rotation : { x : -0.42, y : 0.85, z : 0.18 },
        offset : { x : 0, y : 0.12, z : 0.05 },
    },
    'knife_cs_go.glb' : {
        scale : 1.9,
        rotation : { x : -0.25, y : 0.55, z : 0.1 },
        offset : { x : 0, y : 0.05, z : 0 },
    },
};


// New é usado para criar uma nova instância de um objeto a partir de uma função construtora ou de uma classe.
// No javascript, se seu if, função etc. só tem uma ação, não precisa abrir as chaves ( {} ).

module.CreateCard = function (container, modelName) {
    const card = {};

    card.UIs = {
        ModelContainer : container.querySelector('.weapon-container-model'), // selecionando a class weapon-container-model dentro do html element
        Parallax : container.querySelector('.weapon-card-parallax'),
    };

    card.container = container;
    card.modelName = modelName;
    card.Vars = {};

    card.GetModelFileName = function () {
        return this.modelName.split('/').pop();
    };

    card.GetModelConfig = function () {
        return module._modelConfig[this.GetModelFileName()] || {};
    };

    card.GetMeshBounds = function (model) {

        const box = new THREE.Box3();
        const temp = new THREE.Box3();

        model.updateMatrixWorld(true);

        model.traverse((child) => {
            if (!child.isMesh || !child.geometry) return;

            if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();

            temp.copy(child.geometry.boundingBox).applyMatrix4(child.matrixWorld);
            box.union(temp);
        });

        return box;
    };

    card.FitModel = function (model, options = {}) {

        model.position.set(0, 0, 0);
        model.rotation.set(0, 0, 0);
        model.scale.set(1, 1, 1);
        model.updateMatrixWorld(true);

        let box = this.GetMeshBounds(model);

        // alguns glbs tem nodes vazios longe da mesh e quebram o setFromObject
        if (box.isEmpty()) box = new THREE.Box3().setFromObject(model);

        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        // math.max retorna o maior valor entre os seus parametros
        const maxAxis = Math.max(size.x, size.y, size.z) || 1;
        const scaleMultiplier = options.scale ?? 1.75;
        const scale = scaleMultiplier / maxAxis;

        const holder = new THREE.Group();

        model.position.copy(center).multiplyScalar(-1);
        model.scale.setScalar(scale);
        holder.add(model);

        if (options.rotation) {
            holder.rotation.set(
                options.rotation.x ?? 0,
                options.rotation.y ?? 0,
                options.rotation.z ?? 0
            );
        }

        if (options.offset) {
            holder.position.set(
                options.offset.x ?? 0,
                options.offset.y ?? 0,
                options.offset.z ?? 0
            );
        }

        return holder;
    };

    card.CreateViewer = function () {

        if (!this.UIs.ModelContainer) return;

        const Scene = new THREE.Scene();
        this.Vars.Scene = Scene;

        const Camera = new THREE.PerspectiveCamera(
            42,
            1,
            0.1,
            100
        );
        Camera.position.set(0, 0.15, 2.4);
        this.Vars.Camera = Camera;

        const Pivot = new THREE.Group();
        Scene.add(Pivot);
        this.Vars.Pivot = Pivot;

        this.Vars.Loaded = false;
        this.Vars.AutoRotate = 0.004;
        this.Vars.LookTarget = { x: 0, y: 0 };
        this.Vars.LookCurrent = { x: 0, y: 0 };

        return true;
    };

    card.Render = function () {

        if (!this.Vars.Scene || !this.UIs.ModelContainer) return;

        const Render = new THREE.WebGLRenderer({
            alpha : true, // deixa o fundo do container transparente
            antialias : true, // anti aliasing (anti serrilhado)
        });

        Render.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        Render.outputColorSpace = THREE.SRGBColorSpace;

        const { clientWidth, clientHeight } = this.UIs.ModelContainer;
        // a mesma coisa de
        /*
            const clientWidth = this.UIs.ModelContainer.clientWidth;
            const clientHeight = this.UIs.ModelContainer.clientHeight;
        */

        Render.setSize(clientWidth, clientHeight);
        this.UIs.ModelContainer.appendChild(Render.domElement); // elemento que contem a renderizacao 3d pra colocar dentro de algum lugar no document
        this.Vars.Render = Render;

        // -- Light settings

        const AmbientLight = new THREE.AmbientLight(0xffffff, 0.85);
        const KeyLight = new THREE.DirectionalLight(0xfff2cc, 1.35);
        const RimLight = new THREE.DirectionalLight(0x6b8cff, 0.65);

        KeyLight.position.set(2.5, 3, 4);
        RimLight.position.set(-3, 1.5, -2);

        this.Vars.Scene.add(AmbientLight, KeyLight, RimLight);

        // glb format = formato de modelo 3d que contem as texturas juntas ao modelo

        // load model
        /*
            parametros da função :

            modelo,
            onLoad,
            onProgress,
            onError
        */

        module._loader.load(
            this.modelName, // caminho para o modelo a partir do html do projeto
            // on load function
            (gltf) => {
                const modelConfig = this.GetModelConfig();
                const model = this.FitModel(gltf.scene.clone(), modelConfig);

                this.Vars.Pivot.clear();
                this.Vars.Pivot.add(model);
                this.Vars.Loaded = true;
            },
            undefined,
            (error) => {
                console.error(`Erro ao carregar arma: ${this.modelName}`, error);
            }
        );

        // os caminhos em geral no js variam de acordo com as ferramentas usadas
    };

    card.ResizeViewer = function () {

        const { clientWidth, clientHeight } = this.UIs.ModelContainer;

        if (!clientWidth || !clientHeight) return;
        if (!this.Vars.Camera || !this.Vars.Render) return;

        this.Vars.Camera.aspect = clientWidth / clientHeight;
        this.Vars.Camera.updateProjectionMatrix();
        this.Vars.Render.setSize(clientWidth, clientHeight, false);
    };

    card.BindParallax = function () {

        if (!this.UIs.Parallax) return;

        const resetTilt = () => {
            
            this.UIs.Parallax.style.setProperty('--tilt-x', '0deg');
            this.UIs.Parallax.style.setProperty('--tilt-y', '0deg');
            this.UIs.Parallax.style.setProperty('--lift', '0rem');

            this.Vars.LookTarget.x = 0;
            this.Vars.LookTarget.y = 0;
        };

        this.container.addEventListener('mousemove', (event) => {
            const rect = this.container.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

            this.UIs.Parallax.style.setProperty('--tilt-x', `${x * 9}deg`);
            this.UIs.Parallax.style.setProperty('--tilt-y', `${-y * 7}deg`);
            this.UIs.Parallax.style.setProperty('--lift', '0.35rem');
            //lift 'e bom pra fazer efeitinho de levitacao 

            this.Vars.LookTarget.x = x * 0.35;
            this.Vars.LookTarget.y = y * 0.2;
        });

        this.container.addEventListener('mouseleave', resetTilt);
    };

    card.Tick = function () {

        if (!this.Vars.Loaded) return;

        this.Vars.LookCurrent.x += (this.Vars.LookTarget.x - this.Vars.LookCurrent.x) * 0.1;
        this.Vars.LookCurrent.y += (this.Vars.LookTarget.y - this.Vars.LookCurrent.y) * 0.1;

        this.Vars.Pivot.rotation.y += this.Vars.AutoRotate;
        this.Vars.Pivot.rotation.x = this.Vars.LookCurrent.y;
        this.Vars.Pivot.rotation.z = this.Vars.LookCurrent.x * 0.15;

        this.Vars.Render.render(this.Vars.Scene, this.Vars.Camera);
    };

    card.RenderCard = function () {

        const result = this.CreateViewer();
        if (!result) return console.warn('Occured an error while the scene + camera setup');

        this.Render();
        this.ResizeViewer();
        this.BindParallax();

        const resizeObserver = new ResizeObserver(() => {
            this.ResizeViewer();
        });

        resizeObserver.observe(this.UIs.ModelContainer);
        this.Vars.ResizeObserver = resizeObserver;
    };

    return card;
};


module.ApplyCardVariables = function () {

    const root = document.documentElement;

    root.style.setProperty('--weapon-card-scale', '1');
    root.style.setProperty('--weapon-card-min-width', '20rem');
    root.style.setProperty('--weapon-card-model-height', '18rem');
    root.style.setProperty('--weapon-card-gap', '2rem');
};


module.Tick = function () {

    if (!module._running) return;

    requestAnimationFrame(module.Tick);
    module._cards.forEach((card) => card.Tick());
};


module.Init = function () {

    const containers = document.querySelectorAll('.weapon-container');

    if (!containers.length) return;

    module.ApplyCardVariables();

    containers.forEach((container) => {
        const modelPath = container.dataset.model;
        if (!modelPath) return;

        const card = module.CreateCard(container, modelPath);
        card.RenderCard();
        module._cards.push(card);
    });

    module._running = true;
    module.Tick();
};


export default module;
