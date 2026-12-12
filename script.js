const dataFile = document.querySelector('#data-file');
const dropZone = document.querySelector('#drop-zone');
const fileStatus = document.querySelector('#file-status');
const graphOutput = document.querySelector('#graph-output');
const graphType = document.querySelector('#graph-type');
const homeScreen = document.querySelector('#home-screen');
const siteGuideScreen = document.querySelector('#site-guide-screen');
const siteGuideButton = document.querySelector('#site-guide-button');
const oilCodeSourceStatus = document.querySelector('#oil-code-source-status');
const oilCodeSourceReload = document.querySelector('#oil-code-source-reload');
const oilCodeSourceFile = document.querySelector('#oil-code-source-file');
const oilCodeTopicSelect = document.querySelector('#oil-code-topic');
const oilCodeTopicDescription = document.querySelector('#oil-code-topic-description');
const oilCodeLines = document.querySelector('#oil-code-lines');
const oilCodeExplanation = document.querySelector('#oil-code-explanation');
let oilCodeSourceText = '';
let oilCodeSourceLoaded = false;
const oilCodeTopics = {
  data: {
    description: '선택한 엑셀 파일을 읽고, 물질·시간·흡착량 열을 숫자 측정값으로 정리하는 흐름입니다.',
    binding: 'oilPredictionFile.addEventListener(\'change\', () => handleOilPredictionFiles(oilPredictionFile.files));',
    functions: ['handleOilPredictionFiles', 'loadOilPredictionSheet', 'getOilPredictionMeasurements'],
    inlineTemplate: 'oil-code-inline-data',
    fallbackFunctions: ['getOilPredictionMeasurements']
  },
  estimate: {
    description: '같은 물질·시간의 반복값을 평균으로 묶고, 입력 시간이 측정값 사이인지 바깥인지에 따라 예측 방법을 고릅니다.',
    binding: 'oilPredictionForm.addEventListener(\'submit\', runOilPrediction);',
    functions: ['runOilPrediction'],
    inlineTemplate: 'oil-code-inline-estimate',
    fallbackFunctions: ['estimateOilCurveValue']
  },
  validation: {
    description: '예측에 사용하지 않은 파일에서 같은 물질·시간의 값만 골라 MAE, RMSE, 편향과 오차율을 계산합니다.',
    binding: 'oilPredictionValidationFile.addEventListener(\'change\', () => handleOilPredictionValidationFiles(oilPredictionValidationFile.files));',
    functions: ['handleOilPredictionValidationFiles', 'readOilPredictionWorkbookMeasurements', 'calculateOilPredictionValidationMetrics', 'renderOilPredictionValidation'],
    inlineTemplate: 'oil-code-inline-validation',
    fallbackFunctions: ['calculateOilPredictionValidationMetrics']
  }
};
const simulationScreen = document.querySelector('#simulation-screen');
const predictionScreen = document.querySelector('#prediction-screen');
const graphScreen = document.querySelector('#graph-screen');
const causeScreen = document.querySelector('#cause-screen');
const causeButton = document.querySelector('#cause-button');
const causeForm = document.querySelector('#cause-form');
const causePhoto = document.querySelector('#cause-photo');
const causePhotoStatus = document.querySelector('#cause-photo-status');
const causePhotoFrame = document.querySelector('#cause-photo-frame');
const causePhotoPreview = document.querySelector('#cause-photo-preview');
const causeObservation = document.querySelector('#cause-observation');
const causeConditions = document.querySelector('#cause-conditions');
const causeResult = document.querySelector('#cause-result');
const causeExportPanel = document.querySelector('#cause-export-panel');
const causeExportStatus = document.querySelector('#cause-export-status');
const causeExportButton = document.querySelector('#cause-export-button');
let causeRecords = [];
let causePhotoDataUrl = '';
let causePhotoName = '';
let causePhotoUrl = null;
const simulationForm = document.querySelector('#simulation-form');
const predictionButton = document.querySelector('#prediction-button');
const oilPredictionButton = document.querySelector('#oil-prediction-button');
const oilPredictionScreen = document.querySelector('#oil-prediction-screen');
const oilPredictionDropZone = document.querySelector('#oil-prediction-drop-zone');
const oilPredictionFile = document.querySelector('#oil-prediction-file');
const oilPredictionFileStatus = document.querySelector('#oil-prediction-file-status');
const oilPredictionSettings = document.querySelector('#oil-prediction-settings');
const oilPredictionSheet = document.querySelector('#oil-prediction-sheet');
const oilPredictionMaterialColumn = document.querySelector('#oil-prediction-material-column');
const oilPredictionTimeColumn = document.querySelector('#oil-prediction-time-column');
const oilPredictionValueColumn = document.querySelector('#oil-prediction-value-column');
const oilPredictionForm = document.querySelector('#oil-prediction-form');
const oilPredictionMaterial = document.querySelector('#oil-prediction-material');
const oilPredictionTime = document.querySelector('#oil-prediction-time');
const oilPredictionResult = document.querySelector('#oil-prediction-result');
const oilPredictionChartPanel = document.querySelector('#oil-prediction-chart-panel');
const oilPredictionChartXAxis = document.querySelector('#oil-prediction-chart-x');
const oilPredictionChartYAxis = document.querySelector('#oil-prediction-chart-y');
const oilPredictionChartNote = document.querySelector('#oil-prediction-chart-note');
const oilPredictionChartOutput = document.querySelector('#oil-prediction-chart-output');
const oilPredictionValidationPanel = document.querySelector('#oil-prediction-validation');
const oilPredictionValidationFile = document.querySelector('#oil-prediction-validation-file');
const oilPredictionValidationStatus = document.querySelector('#oil-prediction-validation-status');
const oilPredictionValidationMaterial = document.querySelector('#oil-prediction-validation-material');
const oilPredictionValidationRun = document.querySelector('#oil-prediction-validation-run');
const oilPredictionValidationResults = document.querySelector('#oil-prediction-validation-results');
let oilPredictionWorkbook = null;
let oilPredictionWorkbooks = [];
let oilPredictionHeaders = [];
let oilPredictionRows = [];
let oilPredictionRowSets = [];
let oilPredictionValidationMeasurements = null;
let oilPredictionCurrentPrediction = null;
const predictionDropZone = document.querySelector('#prediction-drop-zone');
const predictionFile = document.querySelector('#prediction-file');
const predictionFileStatus = document.querySelector('#prediction-file-status');
const predictionForm = document.querySelector('#prediction-form');
const predictionTargetDay = document.querySelector('#prediction-target-day');
const predictionMagnesiumDose = document.querySelector('#prediction-magnesium-dose');
const predictionTemperature = document.querySelector('#prediction-temperature');
const predictionResult = document.querySelector('#prediction-result');
const predictionChartPanel = document.querySelector('#prediction-chart-panel');
const predictionChartXAxis = document.querySelector('#prediction-chart-x-axis');
const predictionChartYAxis = document.querySelector('#prediction-chart-y-axis');
const predictionChartUpdate = document.querySelector('#prediction-chart-update');
const predictionChartNote = document.querySelector('#prediction-chart-note');
const predictionChartOutput = document.querySelector('#prediction-chart-output');
const predictionVisualButton = document.querySelector('#prediction-visual-button');
const predictionVisual = document.querySelector('#prediction-visual');
const predictionVisualLabel = document.querySelector('#prediction-visual-label');
const predictionPlantGrid = document.querySelector('#prediction-plant-grid');
const predictionVisualPlay = document.querySelector('#prediction-visual-play');
const predictionVisualPause = document.querySelector('#prediction-visual-pause');
const predictionVisualStop = document.querySelector('#prediction-visual-stop');
let predictionGroups = {};
let predictionForecasts = [];
let predictionTimeline = [];
let predictionForecastConditions = null;
let predictionVisualMaxLength = 1;
let predictionAnimationFrame = null;
let predictionAnimationStart = 0;
let predictionAnimationElapsed = 0;
let predictionAnimationPlaying = false;
let predictionDisplayedDay = 1;
const simulationResult = document.querySelector('#simulation-result');
const simulationCondition = document.querySelector('#magnesium-amount');
const originalSimulationConditionOptions = simulationCondition.innerHTML;
const simulationReliabilityPanel = document.querySelector('#simulation-reliability-panel');
const simulationReliabilitySummary = document.querySelector('#simulation-reliability-summary');
const simulationReliabilityTableBody = document.querySelector('#simulation-reliability-table-body');
const simulationReliabilityMetric = document.querySelector('#simulation-reliability-metric');
const originalSimulationReliabilityOptions = simulationReliabilityMetric.innerHTML;

let simulationHoldoutDatasets = [];
const simulationExternalValidation = document.querySelector('#simulation-external-validation');
const simulationValidationFile = document.querySelector('#simulation-validation-file');
const simulationValidationStatus = document.querySelector('#simulation-validation-status');
const simulationValidationResults = document.querySelector('#simulation-validation-results');
let simulationValidationGroups = null;
const predictionValidationFile = document.querySelector('#prediction-validation-file');
const predictionValidationTemperature = document.querySelector('#prediction-validation-temperature');
const predictionValidationStatus = document.querySelector('#prediction-validation-status');
const predictionValidationResults = document.querySelector('#prediction-validation-results');
let predictionValidationGroups = null;
const simulationFile = document.querySelector('#simulation-file');
const simulationDropZone = document.querySelector('#simulation-drop-zone');
const simulationFileStatus = document.querySelector('#simulation-file-status');
const visualViewButton = document.querySelector('#visual-view-button');
const visualSimulation = document.querySelector('#visual-simulation');
const visualDayLabel = document.querySelector('#visual-day-label');
const plantGrid = document.querySelector('#plant-grid');
const visualPlay = document.querySelector('#visual-play');
const visualPause = document.querySelector('#visual-pause');
const visualStop = document.querySelector('#visual-stop');
const simulationSettings = document.querySelector('#simulation-settings');
const simulationFormulaPanel = document.querySelector('.simulation-formula');
const genericSimulationFields = document.querySelector('#generic-simulation-fields');
const genericConditionColumn = document.querySelector('#simulation-condition-column');
const genericTimeColumn = document.querySelector('#simulation-time-column');
const genericValueColumn = document.querySelector('#simulation-value-column');
const genericMetricFields = document.querySelector('#simulation-metric-fields');
const genericMetricColumn = document.querySelector('#simulation-metric-column');
const genericMetricValue = document.querySelector('#simulation-metric-value');
const magnesiumColumn = document.querySelector('#magnesium-column');
const lengthColumn = document.querySelector('#length-column');
const leavesColumn = document.querySelector('#leaves-column');
const budsColumn = document.querySelector('#buds-column');
const simulationSheet = document.querySelector('#simulation-sheet');
const simulationDay = document.querySelector('#simulation-day');
const axisSection = document.querySelector('#axis-section');
const columnChips = document.querySelector('#column-chips');
const xAxisDrop = document.querySelector('#x-axis-drop');
const yAxisDrop = document.querySelector('#y-axis-drop');
const graphColors = ['#4b5563', '#e45756', '#2f80ed', '#f2994a', '#27ae60', '#9b51e0', '#00a6a6', '#f2c94c'];
let currentRows = null;
let currentFileName = '';
let selectedXColumn = 0;
let selectedYColumn = 1;
let simulationRows = [];
let simulationHeaders = [];
let simulationWorkbook = null;
let simulationGroups = {};
let simulationMode = 'magnesium';
let genericSimulationRows = [];
let genericSimulationHeaders = [];
let genericOilAbsorptionTable = false;
let genericSimulationGroups = new Map();
let genericSimulationDays = [];
let genericSimulationDayPositions = new Map();
let genericSimulationMetricLabel = '';
let simulationComparisonData = null;
let simulationValuesVisible = true;
try {
  simulationValuesVisible = localStorage.getItem('simulation-values-visible') !== 'false';
} catch {}
let visualCurrentDay = 0;
let visualStartDay = 0;
let visualEndDay = 0;
let visualAnimationFrame = null;
let visualLastTimestamp = 0;
const visualCategories = [
  ['증류수 대조군', '증류수 대조군'],
  ['자연드림 생수', '자연드림 생수'],
  ['마그네슘 결핍 저농도', '결핍 저농도'],
  ['저-중간농도', '저-중간농도'],
  ['최적농도', '최적농도'],
  ['과다농도', '과다농도'],
  ['고농도', '고농도']
];

document.querySelector('#simulation-button').addEventListener('click', () => showScreen(simulationScreen));
predictionButton.addEventListener('click', () => showScreen(predictionScreen));
oilPredictionButton.addEventListener('click', () => showScreen(oilPredictionScreen));
document.querySelector('#graph-button').addEventListener('click', () => showScreen(graphScreen));
siteGuideButton.addEventListener('click', async () => {
  showScreen(siteGuideScreen);
  if (!oilCodeSourceLoaded) await loadOilCodeSource();
});
document.querySelectorAll('[data-back-home]').forEach((button) => button.addEventListener('click', () => showScreen(homeScreen)));

function showScreen(screen) {
  [homeScreen, simulationScreen, predictionScreen, oilPredictionScreen, graphScreen, causeScreen, siteGuideScreen].forEach((item) => { item.hidden = item !== screen; });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setOilCodeSourceStatus(message, state = '') {
  oilCodeSourceStatus.textContent = message;
  oilCodeSourceStatus.dataset.state = state;
}

async function loadOilCodeSource() {
  setOilCodeSourceStatus('프로젝트의 script.js를 불러오는 중입니다.');
  try {
    const response = await fetch('script.js', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    oilCodeSourceText = await response.text();
    oilCodeSourceLoaded = true;
    setOilCodeSourceStatus('실제 script.js를 불러왔습니다. 아래 코드 줄을 눌러 설명을 확인하세요.', 'ready');
  } catch {
    if (oilCodeSourceText) {
      setOilCodeSourceStatus('서버에서 다시 읽지 못해 이전에 불러온 script.js를 표시합니다.', 'error');
    } else {
      setOilCodeSourceStatus('자동으로 불러오지 못했습니다. ‘기기에서 script.js 열기’를 눌러 프로젝트의 script.js를 선택하세요.', 'error');
    }
  }
  renderOilCodeLesson();
}

function extractOilCodeFunction(source, functionName) {
  const escapedName = functionName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const startPattern = new RegExp(`^(?:async\\s+)?function\\s+${escapedName}\\s*\\(`, 'm');
  const match = startPattern.exec(source);
  if (!match) return null;
  const nextFunctionPattern = /^(?:async\s+)?function\s+[A-Za-z_$][\w$]*\s*\(/gm;
  nextFunctionPattern.lastIndex = match.index + match[0].length;
  const nextFunction = nextFunctionPattern.exec(source);
  const end = nextFunction ? nextFunction.index : source.length;
  return { start: match.index, text: source.slice(match.index, end).trimEnd() };
}

function describeOilCodeLine(topic, line) {
  const code = line.trim();
  if (!code) return { concept: '코드 블록 구분', detail: '빈 줄은 서로 다른 처리 단계를 구분해 코드를 읽기 쉽게 합니다.' };
  if (/^\/\//.test(code)) return { concept: '주석', detail: '주석은 개발자가 코드의 목적을 기록하는 글이며 프로그램 계산에는 직접 참여하지 않습니다.' };
  if (/^(?:async\s+)?function\s+/.test(code)) return { concept: '함수 정의', detail: `${topic.description} 이 줄은 재사용할 기능의 이름과 입력 지점을 선언합니다.` };
  if (/addEventListener/.test(code)) return { concept: '이벤트 연결', detail: '사용자의 파일 선택·버튼 클릭·폼 제출 같은 브라우저 이벤트가 발생했을 때 어떤 함수를 실행할지 연결합니다.' };
  if (/XLSX|readExcelWorkbook|arrayBuffer|sheet_to_json/.test(code)) return { concept: '엑셀 읽기', detail: '선택한 파일의 바이트를 읽고 엑셀 시트의 셀을 행과 열의 데이터로 변환합니다.' };
  if (/normalizeOilMaterial/.test(code)) return { concept: '물질명 정규화', detail: '검증 파일과 예측 파일의 물질 이름 표기를 정리해 같은 흡착 물질끼리 비교할 수 있게 합니다.' };
  if (/actuals\.length\s*<\s*3/.test(code)) return { concept: '반복 수 확인', detail: '검증 반복값이 3개보다 적으면 표본이 작다는 안내를 표시합니다. 작은 반복 수만으로 예측의 신뢰도를 확정하기 어렵습니다.' };
  if (/const errors\s*=/.test(code)) return { concept: '예측 오차 정의', detail: '각 반복에서 예측 흡착량에서 독립 실측 흡착량을 뺍니다. 이후 이 오차 목록으로 MAE·RMSE·편향을 계산합니다.' };
  if (/meanAbsolutePercentError|percentageErrors/.test(code)) return { concept: '평균 절대 오차율', detail: '각 실측값 대비 절대 오차의 비율을 평균합니다. 실측값이 0인 경우에는 나눌 수 없어 계산에서 제외합니다.' };
  if (/MAE|\bmae\b/.test(code)) return { concept: '평균 절대 오차', detail: '각 예측값과 실측값 차이의 절댓값을 구해 평균을 냅니다. 값이 작을수록 비교한 검증 자료에 더 가까웠습니다.' };
  if (/RMSE|\brmse\b|Math\.sqrt/.test(code)) return { concept: '제곱평균제곱근 오차', detail: '오차를 제곱해 평균한 뒤 제곱근을 취합니다. 큰 오차에 더 큰 영향을 주며 작을수록 비교 자료와 차이가 작습니다.' };
  if (/\bbias\b/.test(code)) return { concept: '평균 편향', detail: '예측값에서 실측값을 뺀 오차의 평균입니다. 양수는 과대 예측, 음수는 과소 예측 방향을 뜻합니다.' };
  if (/withinTen|0\.1|10%/.test(code)) return { concept: '허용 오차 비율', detail: '실측값과 예측값의 상대 차이가 10% 이내인 반복값의 수를 세어 비교 결과를 요약합니다.' };
  if (/const exact\s*=/.test(code)) return { concept: '같은 시간 측정값 찾기', detail: '입력 시간과 같은 관측 시점이 있는지 찾아, 있으면 보간 대신 그 시간의 실제 평균 측정값을 사용합니다.' };
  if (/isBeforeRange|isAfterRange/.test(code)) return { concept: '관측 범위 확인', detail: '예측하려는 시간이 자료의 첫 시점보다 앞인지 마지막 시점보다 뒤인지 확인해 보간과 범위 밖 처리를 구분합니다.' };
  if (/actuals|targetTime/.test(code) && /filter|Math\.abs|===|&&/.test(code)) return { concept: '조건 맞추기', detail: '검증 자료 중 예측한 흡착 물질과 같은 시간의 측정값만 비교 대상으로 고릅니다. 다른 시간의 값은 섞지 않습니다.' };
  if (/averageValues/.test(code)) return { concept: '반복 측정 평균', detail: '같은 물질과 시간에 여러 번 측정한 흡착량을 평균 내 대표값으로 사용합니다.' };
  if (/new Map|\.set\(|\.get\(/.test(code)) return { concept: '시간별 그룹 만들기', detail: '시간을 키로 사용해 측정값을 묶습니다. 이 구조로 같은 시간의 반복값을 함께 처리합니다.' };
  if (/\.sort\(/.test(code)) return { concept: '시간 순 정렬', detail: '측정 지점을 시간 오름차순으로 정렬해 앞뒤 시점을 찾고 보간할 수 있게 합니다.' };
  if (/slope|right\.value - left\.value|targetTime - left\.time/.test(code)) return { concept: '직선 보간', detail: '예측 시간이 두 측정 시점 사이에 있을 때 두 점 사이의 시간당 변화량을 구해 중간 흡착량을 계산합니다.' };
  if (/isAfterRange|saturationPoint|Math\.max\(\.\.\./.test(code)) return { concept: '관측 범위 이후의 상한', detail: '마지막 측정 이후에는 관측된 최대 흡착량을 상한으로 둡니다. 이는 실제 포화 용량을 측정한 결과가 아니라 예측 가정입니다.' };
  if (/Math\.max\(0|unclampedEstimate/.test(code)) return { concept: '물리적 하한', detail: '흡착량이 음수가 되지 않도록 계산 결과의 최소값을 0g으로 제한합니다.' };
  if (/Number\(|Number\.isFinite|parseSimulationNumber/.test(code)) return { concept: '숫자 변환과 확인', detail: '엑셀 셀이나 입력 칸의 값을 숫자로 바꾸고, 계산 가능한 유효한 숫자인지 확인합니다.' };
  if (/\.map\(/.test(code)) return { concept: '목록 변환', detail: '배열의 각 측정값에 같은 계산을 적용해 결과 목록을 만듭니다.' };
  if (/\.filter\(/.test(code)) return { concept: '조건에 맞는 자료 선택', detail: '전체 측정값에서 현재 물질·시간 등 조건에 맞는 항목만 남깁니다.' };
  if (/\.reduce\(/.test(code)) return { concept: '누적 계산', detail: '목록을 순서대로 합산해 평균 오차 같은 요약 통계를 계산합니다.' };
  if (/\bif\s*\(|\?/.test(code)) return { concept: '조건 분기', detail: '입력 시간과 관측 범위, 측정값 유무에 따라 정확한 측정값·보간·상한 처리 등 다른 계산 경로를 선택합니다.' };
  if (/\breturn\b/.test(code)) return { concept: '결과 반환', detail: '현재 함수에서 계산한 값이나 자료를 호출한 쪽으로 돌려보냅니다.' };
  if (/\btry\b|\bcatch\b|throw new Error/.test(code)) return { concept: '오류 처리', detail: '엑셀 표를 읽지 못하거나 필요한 열이 없을 때 오류를 잡아 사용자에게 문제를 알립니다.' };
  if (/innerHTML|replaceChildren|textContent/.test(code)) return { concept: '화면 갱신', detail: '계산 결과나 안내 문구를 페이지에 표시하거나 이전 결과를 지웁니다.' };
  if (/^\}/.test(code) || /\{$/.test(code)) return { concept: '코드 블록', detail: '중괄호는 함수나 조건문이 시작하고 끝나는 범위를 표시합니다.' };
  if (/^const\s|^let\s/.test(code)) return { concept: '변수 선언', detail: '이름을 붙여 측정 자료, 선택 조건 또는 중간 계산값을 저장합니다. const는 다시 대입하지 않는 값, let은 이후 값이 달라질 수 있는 변수에 사용합니다.' };
  return { concept: '계산 흐름', detail: `${topic.description} 이 줄은 선택한 코드 단계에서 필요한 값을 준비하거나 다음 처리로 넘깁니다.` };
}

function renderOilCodeExplanation(topic, lineNumber, line) {
  const explanation = describeOilCodeLine(topic, line);
  oilCodeExplanation.replaceChildren();
  const heading = document.createElement('strong');
  heading.textContent = `줄 ${lineNumber} · ${explanation.concept}`;
  const code = document.createElement('pre');
  const codeText = document.createElement('code');
  codeText.textContent = line || '(빈 줄)';
  code.appendChild(codeText);
  const paragraph = document.createElement('p');
  paragraph.textContent = explanation.detail;
  oilCodeExplanation.append(heading, code, paragraph);
}

function renderOilCodeLesson() {
  if (!oilCodeLines || !oilCodeTopicSelect) return;
  const topic = oilCodeTopics[oilCodeTopicSelect.value];
  if (!topic) return;
  oilCodeTopicDescription.textContent = topic.description;
  oilCodeLines.replaceChildren();
  let source = oilCodeSourceText;
  let functionsToShow = topic.functions;
  if (!source) {
    const inlineTemplate = document.querySelector(`#${topic.inlineTemplate}`);
    source = inlineTemplate?.content.querySelector('code')?.textContent.trim() || '';
    functionsToShow = topic.fallbackFunctions;
  }
  if (!source) {
    const message = document.createElement('p');
    message.className = 'oil-code-unavailable';
    message.textContent = 'index.html에 포함된 코드 예시를 읽지 못했습니다.';
    oilCodeLines.appendChild(message);
    oilCodeExplanation.innerHTML = '<strong>코드 예시를 읽지 못했습니다.</strong><p>페이지 코드를 확인해 주세요.</p>';
    return;
  }
  let firstLine = null;
  const addCodeLine = (line, actualLineNumber, lineTopic, lineKind = '') => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'oil-code-line';
    button.dataset.actualLine = String(actualLineNumber);
    button.setAttribute('aria-pressed', 'false');
    const number = document.createElement('span');
    number.className = 'oil-code-line-number';
    number.textContent = lineKind === 'binding' ? '연결' : String(actualLineNumber);
    const text = document.createElement('code');
    text.textContent = line || ' ';
    button.append(number, text);
    button.addEventListener('click', () => {
      oilCodeLines.querySelectorAll('.oil-code-line[aria-pressed="true"]').forEach((active) => active.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      renderOilCodeExplanation(lineTopic, lineKind === 'binding' ? '연결' : actualLineNumber, line);
    });
    oilCodeLines.appendChild(button);
    if (firstLine === null && line.trim()) firstLine = { button, line, actualLineNumber, lineTopic, lineKind };
  };
  const bindingHeading = document.createElement('h3');
  bindingHeading.textContent = '화면 이벤트와 예측 함수를 연결하는 줄';
  oilCodeLines.appendChild(bindingHeading);
  addCodeLine(topic.binding, 0, topic, 'binding');

  let missingFunction = false;
  functionsToShow.forEach((functionName) => {
    const extracted = extractOilCodeFunction(source, functionName);
    if (!extracted) {
      missingFunction = true;
      return;
    }
    const heading = document.createElement('h3');
    heading.textContent = `${functionName}() 함수`;
    oilCodeLines.appendChild(heading);
    const firstActualLine = source.slice(0, extracted.start).split('\n').length;
    extracted.text.split('\n').forEach((line, index) => addCodeLine(line, firstActualLine + index, topic));
  });
  if (missingFunction) {
    const warning = document.createElement('p');
    warning.className = 'oil-code-unavailable';
    warning.textContent = oilCodeSourceText
      ? 'script.js에서 일부 기능 함수를 찾지 못했습니다. 관련 기능이 수정되었는지 확인해 주세요.'
      : '이 예시에서 코드를 찾지 못했습니다. index.html 안의 예시 코드를 확인해 주세요.';
    oilCodeLines.prepend(warning);
  }
  if (firstLine) {
    firstLine.button.setAttribute('aria-pressed', 'true');
    renderOilCodeExplanation(firstLine.lineTopic, firstLine.lineKind === 'binding' ? '연결' : firstLine.actualLineNumber, firstLine.line);
  }
}

oilCodeTopicSelect.addEventListener('change', renderOilCodeLesson);
oilCodeSourceReload.addEventListener('click', loadOilCodeSource);
oilCodeSourceFile.addEventListener('change', async () => {
  const file = oilCodeSourceFile.files?.[0];
  if (!file) return;
  if (!file.name.toLowerCase().endsWith('.js')) {
    setOilCodeSourceStatus('JavaScript 파일인 script.js를 선택해 주세요.', 'error');
    oilCodeSourceFile.value = '';
    return;
  }
  try {
    oilCodeSourceText = await file.text();
    oilCodeSourceLoaded = true;
    setOilCodeSourceStatus(`${file.name}을(를) 읽었습니다. 관련 코드 줄을 표시합니다.`, 'ready');
    renderOilCodeLesson();
  } catch (error) {
    setOilCodeSourceStatus(`파일을 읽지 못했습니다: ${error.message}`, 'error');
  }
  oilCodeSourceFile.value = '';
});
causeButton.addEventListener('click', () => showScreen(causeScreen));
causePhoto.addEventListener('change', () => showCausePhoto(causePhoto.files[0]));
causeForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const observation = causeObservation.value.trim();
  const conditions = causeConditions.value.trim();
  if (!observation || !causePhotoDataUrl) return;

  const submitButton = causeForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'AI가 사진과 기록을 분석하고 있습니다…';
  causeResult.replaceChildren();
  const loading = document.createElement('p');
  loading.className = 'cause-loading';
  loading.textContent = '잎의 상태와 입력한 실험 조건을 함께 살펴보고 있습니다. 잠시 기다려 주세요.';
  causeResult.appendChild(loading);

  try {
    const response = await fetch('/api/analyze-plant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ observation, conditions, photoDataUrl: causePhotoDataUrl })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'AI 분석 요청을 완료하지 못했습니다.');

    renderCauseAnalysis(result);
    const causes = (result.cause_candidates || []).map((item) => ({
      title: item.cause,
      strength: item.evidence_strength,
      evidence: item.evidence,
      alternative: item.alternative_explanation,
      check: (item.checks || []).join(' / ')
    }));
    causeRecords.push({
      recordedAt: new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }),
      observation,
      conditions: conditions || '입력하지 않음',
      photoName: causePhotoName || '사진 없음',
      photoDataUrl: causePhotoDataUrl,
      visualObservations: result.visual_observations || [],
      causes
    });
    causeExportPanel.hidden = false;
    causeExportButton.disabled = false;
    causeExportStatus.textContent = '현재 페이지의 AI 분석 기록 ' + causeRecords.length + '건을 엑셀 파일에 저장할 수 있습니다.';
  } catch (error) {
    causeResult.replaceChildren();
    const errorMessage = document.createElement('p');
    errorMessage.className = 'graph-error';
    errorMessage.textContent = error instanceof TypeError
      ? 'AI 서버에 연결하지 못했습니다. index.html을 직접 열지 말고 실행하기.bat으로 앱을 시작해 주세요.'
      : error.message;
    causeResult.appendChild(errorMessage);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'AI로 사진과 기록 분석하기';
  }
});
async function showCausePhoto(file) {
  if (causePhotoUrl) URL.revokeObjectURL(causePhotoUrl);
  causePhotoUrl = null;
  causePhotoDataUrl = '';
  causePhotoName = '';
  causePhotoFrame.hidden = true;
  causePhotoPreview.removeAttribute('src');
  if (!file) {
    causePhotoStatus.textContent = '사진은 이 화면에서 미리 보기로 표시됩니다.';
    causePhotoStatus.classList.remove('is-error');
    return;
  }
  if (!['image/png', 'image/jpeg', 'image/gif'].includes(file.type)) {
    causePhotoStatus.textContent = '엑셀에 넣을 수 있도록 PNG, JPG, GIF 사진을 선택해 주세요.';
    causePhotoStatus.classList.add('is-error');
    causePhoto.value = '';
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    causePhotoStatus.textContent = '사진은 10MB 이하 파일을 선택해 주세요.';
    causePhotoStatus.classList.add('is-error');
    causePhoto.value = '';
    return;
  }
  try {
    causePhotoDataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
    causePhotoName = file.name;
    causePhotoUrl = URL.createObjectURL(file);
    causePhotoPreview.src = causePhotoUrl;
    causePhotoFrame.hidden = false;
    causePhotoStatus.textContent = file.name + ' 사진을 미리 보고 관찰 기록에 사용할 수 있습니다.';
    causePhotoStatus.classList.remove('is-error');
  } catch {
    causePhotoDataUrl = '';
    causePhotoName = '';
    causePhotoStatus.textContent = '사진을 읽지 못했습니다. 다른 사진을 선택해 주세요.';
    causePhotoStatus.classList.add('is-error');
  }
}
causeExportButton.addEventListener('click', exportCauseRecords);

async function exportCauseRecords() {
  if (!causeRecords.length) return;
  if (!window.ExcelJS) {
    causeExportStatus.textContent = '엑셀 저장 도구를 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.';
    return;
  }
  causeExportButton.disabled = true;
  causeExportStatus.textContent = '엑셀 파일을 만들고 있습니다.';
  try {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = '실험 도구';
    workbook.created = new Date();
    const worksheet = workbook.addWorksheet('식물 관찰 기록', { views: [{ state: 'frozen', ySplit: 1 }] });
    worksheet.columns = [
      { header: '번호', key: 'number', width: 8 },
      { header: '기록 시각', key: 'recordedAt', width: 22 },
      { header: '실험 조건', key: 'conditions', width: 32 },
      { header: '관찰한 변화', key: 'observation', width: 42 },
      { header: '원인 후보 1', key: 'cause1', width: 26 },
      { header: '원인 후보 2', key: 'cause2', width: 26 },
      { header: '원인 후보 3', key: 'cause3', width: 26 },
      { header: 'AI 근거·대안·확인 방법', key: 'checks', width: 64 },
      { header: '사진 파일명', key: 'photoName', width: 28 },
      { header: '사진', key: 'photo', width: 20 }
    ];
    const header = worksheet.getRow(1);
    header.height = 30;
    header.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7357E8' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    });
    worksheet.autoFilter = { from: 'A1', to: 'J' + (causeRecords.length + 1) };

    causeRecords.forEach((record, index) => {
      const row = worksheet.addRow({
        number: index + 1,
        recordedAt: record.recordedAt,
        conditions: record.conditions,
        observation: record.observation,
        cause1: record.causes[0]?.title || '',
        cause2: record.causes[1]?.title || '',
        cause3: record.causes[2]?.title || '',
        checks: '사진 관찰: ' + (record.visualObservations || []).join(' / ') + '\n' + record.causes.map((cause, causeIndex) => (causeIndex + 1) + '. ' + cause.title + ' (근거 강도: ' + translateEvidenceStrength(cause.strength) + ')\n근거: ' + cause.evidence + '\n다른 가능성: ' + cause.alternative + '\n확인: ' + cause.check).join('\n\n'),
        photoName: record.photoName,
        photo: record.photoDataUrl ? '첨부' : '없음'
      });
      row.height = record.photoDataUrl ? 64 : 38;
      row.eachCell((cell) => {
        cell.alignment = { vertical: 'top', wrapText: true };
        cell.border = { bottom: { style: 'thin', color: { argb: 'FFE7E4F0' } } };
      });
      if (record.photoDataUrl) {
        const mime = record.photoDataUrl.slice(5, record.photoDataUrl.indexOf(';'));
        const extension = mime === 'image/jpeg' ? 'jpeg' : mime.slice('image/'.length);
        const imageId = workbook.addImage({ base64: record.photoDataUrl, extension });
        worksheet.addImage(imageId, {
          tl: { col: 9, row: row.number - 1 },
          ext: { width: 112, height: 72 }
        });
      }
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = '식물_관찰_원인기록_' + new Date().toISOString().slice(0, 10) + '.xlsx';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    causeExportStatus.textContent = causeRecords.length + '건의 관찰 정보, 원인 후보와 사진을 엑셀 파일로 저장했습니다.';
  } catch (error) {
    causeExportStatus.textContent = '엑셀 파일을 만들지 못했습니다. ' + (error.message || '다시 시도해 주세요.');
  } finally {
    causeExportButton.disabled = false;
  }
}
function renderCauseAnalysis(result) {
  causeResult.replaceChildren();
  const observationsHeading = document.createElement('div');
  observationsHeading.className = 'cause-result-heading';
  const observationsTitle = document.createElement('h2');
  observationsTitle.textContent = '사진에서 관찰한 모습';
  observationsHeading.appendChild(observationsTitle);
  causeResult.appendChild(observationsHeading);

  const visualList = document.createElement('ul');
  visualList.className = 'cause-observation-list';
  (result.visual_observations || []).forEach((observation) => {
    const item = document.createElement('li');
    item.textContent = observation;
    visualList.appendChild(item);
  });
  if (!visualList.children.length) {
    const item = document.createElement('li');
    item.textContent = '사진에서 뚜렷한 변화 특징을 확인하지 못했습니다.';
    visualList.appendChild(item);
  }
  causeResult.appendChild(visualList);

  const causeHeading = document.createElement('div');
  causeHeading.className = 'cause-result-heading cause-ai-heading';
  const causeTitle = document.createElement('h2');
  causeTitle.textContent = '가능한 원인 가설';
  const causeDescription = document.createElement('p');
  causeDescription.textContent = '각 후보의 근거와 다른 가능성, 확인할 실험을 함께 살펴보세요. 근거 강도는 확률이 아닙니다.';
  causeHeading.append(causeTitle, causeDescription);
  causeResult.appendChild(causeHeading);

  const list = document.createElement('ol');
  list.className = 'cause-candidate-list';
  (result.cause_candidates || []).forEach((candidate, index) => {
    const item = document.createElement('li');
    item.className = 'cause-candidate';
    const rank = document.createElement('div');
    rank.className = 'cause-rank';
    rank.textContent = String(index + 1);
    const detail = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = candidate.cause || '원인 후보';
    detail.appendChild(title);
    appendCauseDetail(detail, '근거 강도', translateEvidenceStrength(candidate.evidence_strength), 'cause-evidence');
    appendCauseDetail(detail, '근거', candidate.evidence);
    appendCauseDetail(detail, '다른 가능성', candidate.alternative_explanation);
    (candidate.checks || []).forEach((check, checkIndex) => appendCauseDetail(detail, '확인 방법 ' + (checkIndex + 1), check));
    item.append(rank, detail);
    list.appendChild(item);
  });
  causeResult.appendChild(list);

  if (result.missing_information && result.missing_information.length) {
    const missing = document.createElement('p');
    missing.className = 'cause-missing-info';
    missing.textContent = '더 정확히 판단하려면: ' + result.missing_information.join(' · ');
    causeResult.appendChild(missing);
  }
  const note = document.createElement('p');
  note.className = 'cause-disclaimer';
  note.textContent = result.analysis_note || '사진 한 장만으로 원인을 확정할 수 없습니다. 제시된 확인 방법으로 대조 실험을 해 보세요.';
  causeResult.appendChild(note);
}

function appendCauseDetail(parent, label, value, className = '') {
  if (!value) return;
  const paragraph = document.createElement('p');
  if (className) paragraph.className = className;
  const strong = document.createElement('strong');
  strong.textContent = label + ': ';
  paragraph.append(strong, document.createTextNode(value));
  parent.appendChild(paragraph);
}

function translateEvidenceStrength(value) {
  return ({ strong: '강함', moderate: '보통', weak: '약함' })[value] || '판단 어려움';
}
simulationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  simulationHoldoutDatasets = [];
  simulationReliabilityPanel.hidden = true;
  const count = Number(document.querySelector('#trial-count').value);
  const magnesiumAmount = document.querySelector('#magnesium-amount').value;
  if (simulationMode === 'generic') {
    runGenericSimulation(count);
    return;
  }
  if (!simulationRows.length) {
    simulationResult.innerHTML = '<p class="graph-error">먼저 실험 데이터 엑셀 파일을 올려 주세요.</p>';
    return;
  }
  const model = makeSimulationModel(magnesiumAmount, simulationDay.value);
  if (!model) {
    simulationResult.innerHTML = '<p class="graph-error">선택한 마그네슘 처리군과 기간에 생장 길이, 잎 수, 꽃봉오리 수의 측정값이 모두 필요합니다.</p>';
    return;
  }
  const results = Array.from({ length: count }, () => ({
    length: simulateBootstrapMean(model.length),
    leaves: simulateBootstrapMean(model.leaves),
    buds: simulateBootstrapMean(model.buds)
  }));
  const average = (key) => results.reduce((sum, item) => sum + item[key], 0) / results.length;
  simulationComparisonData = { model, results, magnesiumAmount, day: simulationDay.value };
  simulationResult.innerHTML = `<div class="simulation-summary"><div><span>실험 기간</span><strong>${escHtml(simulationDay.value)}</strong></div><div><span>마그네슘 처리군</span><strong>${escHtml(magnesiumAmount)}</strong></div><div><span>재표집 평균의 평균 · 길이</span><strong>${average('length').toFixed(2)}</strong></div><div><span>재표집 평균의 평균 · 잎 수</span><strong>${average('leaves').toFixed(2)}</strong></div><div><span>재표집 평균의 평균 · 꽃봉오리 수</span><strong>${average('buds').toFixed(2)}</strong></div></div><p class="simulation-values">${results.slice(0, 100).map((item, index) => `<span>${index + 1}회 재표집 평균: 길이 ${item.length.toFixed(2)}, 잎 ${item.leaves.toFixed(2)}, 꽃봉오리 ${item.buds.toFixed(2)}</span>`).join('')}</p><section class="simulation-comparison" aria-labelledby="simulation-comparison-title"><div class="simulation-comparison-heading"><div><p class="step-label">BOOTSTRAP DISTRIBUTION</p><h2 id="simulation-comparison-title">원본 자료와 재표집 평균 분포</h2></div><label for="simulation-comparison-metric">비교할 항목<select id="simulation-comparison-metric"><option value="length">생장 길이</option><option value="leaves">잎 수</option><option value="buds">꽃봉오리 수</option></select></label></div><p id="simulation-comparison-note" class="simulation-comparison-note"></p><div id="simulation-comparison-summary" class="simulation-comparison-summary"></div><div id="simulation-comparison-chart" class="simulation-comparison-chart"></div><div id="simulation-comparison-values" class="simulation-comparison-values"></div></section>`;
  const fixedMetricLabels = { length: '생장 길이', leaves: '잎 수', buds: '꽃봉오리 수' };
  const fixedMetrics = Object.entries(model)
    .filter(([, metricModel]) => new Set(metricModel.sourceValues).size === 1)
    .map(([metric]) => fixedMetricLabels[metric]);
  if (fixedMetrics.length) {
    const note = document.createElement('p');
    note.className = 'simulation-formula-caveat';
    note.textContent = `${fixedMetrics.join(', ')} 원본값에 차이가 없어 해당 모의값은 모두 같은 수치입니다. 반복 횟수를 늘려도 값의 종류는 늘어나지 않습니다.`;
    simulationResult.querySelector('.simulation-summary').after(note);
  }
  renderSimulationHoldoutCheck([
    { label: '생장 길이', values: model.length.sourceValues },
    { label: '잎 수', values: model.leaves.sourceValues },
    { label: '꽃봉오리 수', values: model.buds.sourceValues }
  ]);
  addSimulationValuesToggle();
  renderSimulationComparison('length');
  renderSimulationExternalValidation();
});
simulationResult.addEventListener('change', (event) => {
  if (event.target.id === 'simulation-comparison-metric') renderSimulationComparison(event.target.value);
});
simulationResult.addEventListener('click', (event) => {
  const button = event.target.closest('.simulation-values-toggle');
  if (!button) return;
  const values = simulationResult.querySelector('#simulation-values-list');
  if (!values) return;
  values.hidden = !values.hidden;
  simulationValuesVisible = !values.hidden;
  try {
    localStorage.setItem('simulation-values-visible', String(simulationValuesVisible));
  } catch {}
  button.setAttribute('aria-expanded', String(!values.hidden));
  const valueLabel = simulationMode === 'generic' && genericOilAbsorptionTable ? '부트스트랩 평균' : '모의값';
  button.textContent = values.hidden ? `${valueLabel} 보기` : `${valueLabel} 숨기기`;
});

function addSimulationValuesToggle() {
  const values = simulationResult.querySelector('.simulation-values');
  if (!values) return;
  values.id = 'simulation-values-list';
  values.hidden = !simulationValuesVisible;
  let button = simulationResult.querySelector('.simulation-values-toggle');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'simulation-values-toggle';
    values.before(button);
  }
  const valueLabel = simulationMode === 'generic' && genericOilAbsorptionTable ? '부트스트랩 평균' : '모의값';
  button.textContent = simulationValuesVisible ? `${valueLabel} 숨기기` : `${valueLabel} 보기`;
  button.setAttribute('aria-controls', values.id);
  button.setAttribute('aria-expanded', String(simulationValuesVisible));
}

simulationReliabilityMetric.addEventListener('change', () => {
  renderSimulationHoldoutCheck();
});
function renderSimulationHoldoutCheck(datasets = simulationHoldoutDatasets) {
  if (datasets !== simulationHoldoutDatasets) simulationHoldoutDatasets = datasets;
  if (!simulationHoldoutDatasets.length) {
    simulationReliabilityPanel.hidden = true;
    return;
  }
  simulationReliabilityMetric.innerHTML = simulationHoldoutDatasets
    .map((dataset, index) => `<option value="${index}">${escHtml(dataset.label)}</option>`)
    .join('');
  simulationReliabilityPanel.hidden = false;
  renderSimulationHoldoutMetric();
}

function renderSimulationHoldoutMetric() {
  const dataset = simulationHoldoutDatasets[Number(simulationReliabilityMetric.value)];
  const values = (dataset?.values || []).filter(Number.isFinite);
  const n = values.length;
  const format = (value) => Number(value).toFixed(4);
  simulationReliabilityTableBody.innerHTML = '';

  if (n < 2) {
    simulationReliabilitySummary.innerHTML = `<div class="reliability-counts"><span>원본 반복 측정값 <strong>${n}개</strong></span></div><div class="reliability-alerts"><div class="reliability-alert is-neutral"><strong>반복값이 ${n}개라 n−1 평균과 비교할 수 없습니다.</strong><span>원본값이 최소 2개 있어야 한 값을 제외하고 나머지 평균을 계산할 수 있습니다. 시뮬레이션 횟수는 실제 측정값을 대신하지 않습니다.</span></div></div>`;
    return;
  }

  const fullSum = values.reduce((sum, value) => sum + value, 0);
  const fullMean = fullSum / n;
  const folds = values.map((heldOut, index) => {
    const trainingMean = (fullSum - heldOut) / (n - 1);
    const error = heldOut - trainingMean;
    const reconstructedFullMean = ((n - 1) * trainingMean + heldOut) / n;
    return {
      fold: index + 1,
      heldOut,
      trainingMean,
      error,
      absoluteErrorRate: heldOut === 0 ? null : Math.abs(error) / Math.abs(heldOut) * 100,
      formulaCheckDifference: reconstructedFullMean - fullMean
    };
  });
  const meanAbsoluteError = folds.reduce((sum, fold) => sum + Math.abs(fold.error), 0) / n;
  const rootMeanSquaredError = Math.sqrt(folds.reduce((sum, fold) => sum + fold.error ** 2, 0) / n);
  const meanError = folds.reduce((sum, fold) => sum + fold.error, 0) / n;
  const percentErrorFolds = folds.filter((fold) => fold.absoluteErrorRate !== null);
  const meanAbsolutePercentError = percentErrorFolds.length
    ? percentErrorFolds.reduce((sum, fold) => sum + fold.absoluteErrorRate, 0) / percentErrorFolds.length
    : null;
  const maxFormulaCheckDifference = folds.reduce((maximum, fold) => Math.max(maximum, Math.abs(fold.formulaCheckDifference)), 0);
  const valueScale = values.reduce((maximum, value) => Math.max(maximum, Math.abs(value)), 1);
  const formulaTolerance = Number.EPSILON * valueScale * Math.max(16, n * 8);
  const formulaCheckPassed = maxFormulaCheckDifference <= formulaTolerance;
  const smallSampleNote = n < 3
    ? '<div class="reliability-alert is-neutral"><strong>반복값이 적어 참고용으로만 보세요.</strong><span>각 값은 한 번씩 비교했지만, 이 결과만으로 실험의 신뢰도를 확정할 수는 없습니다.</span></div>'
    : '';
  const identicalValuesNote = new Set(values).size === 1
    ? '<div class="reliability-alert is-neutral"><strong>원본 반복값이 모두 같습니다.</strong><span>이번 자료의 제외 오차는 0이지만, 이것만으로 다른 실험에서도 변동이 없다고 결론 내릴 수는 없습니다.</span></div>'
    : '';
  const formulaCheckNote = `<div class="reliability-alert ${formulaCheckPassed ? 'is-positive' : ''}"><strong>평균 공식 검산 ${formulaCheckPassed ? '통과' : '확인 필요'}</strong><span>전체 평균과 n−1 평균·제외값으로 다시 계산한 평균의 최대 차이: ${maxFormulaCheckDifference.toExponential(2)} (허용 오차 ${formulaTolerance.toExponential(2)})</span></div>`;

  simulationReliabilitySummary.innerHTML = `<div class="reliability-counts"><span>원본 반복 측정값 <strong>${n}개</strong></span><span>비교 회차 <strong>${n}회</strong></span><span>오차율 계산에 사용한 값 <strong>${percentErrorFolds.length}개</strong></span></div><div class="simulation-comparison-summary"><div><span>전체 n개 평균</span><strong>${format(fullMean)}</strong></div><div><span>평균 절대 오차 (MAE)</span><strong>${format(meanAbsoluteError)}</strong></div><div><span>제곱평균제곱근 오차 (RMSE)</span><strong>${format(rootMeanSquaredError)}</strong></div><div><span>평균 오차 (제외값−나머지 평균)</span><strong>${format(meanError)}</strong></div><div><span>평균 절대 오차율${percentErrorFolds.length < n ? ' (0 제외)' : ''}</span><strong>${meanAbsolutePercentError === null ? '계산 불가' : `${meanAbsolutePercentError.toFixed(2)}%`}</strong></div></div><div class="reliability-alerts">${formulaCheckNote}${smallSampleNote}${identicalValuesNote}</div>`;
  simulationReliabilityTableBody.innerHTML = folds.map((fold) => `<tr><td>${fold.fold}/${n}</td><td>${format(fullMean)}</td><td>${format(fold.heldOut)}</td><td>${format(fold.trainingMean)}</td><td>${fold.error > 0 ? '+' : ''}${format(fold.error)}</td><td>${fold.absoluteErrorRate === null ? '계산 불가 (실측값 0)' : `${fold.absoluteErrorRate.toFixed(2)}%`}</td><td>${fold.formulaCheckDifference.toExponential(2)}</td></tr>`).join('');
}
visualViewButton.addEventListener('click', () => {
  visualSimulation.hidden = false;
  visualStartDay = getSelectedSimulationDayPosition();
  visualEndDay = getVisualEndDay();
  visualCurrentDay = visualStartDay;
  renderVisualSimulation();
  visualSimulation.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
simulationDay.addEventListener('change', () => {
  if (!visualSimulation.hidden) {
    stopVisualAnimation();
    visualStartDay = getSelectedSimulationDayPosition();
    visualEndDay = getVisualEndDay();
    visualCurrentDay = visualStartDay;
    renderVisualSimulation();
  }
});
visualPlay.addEventListener('click', startVisualAnimation);
visualPause.addEventListener('click', pauseVisualAnimation);
visualStop.addEventListener('click', stopVisualAnimation);

simulationSheet.addEventListener('change', () => {
  if (simulationMode !== 'generic') return;
  try {
    loadGenericSimulationSheet(Number(simulationSheet.value));
  } catch (error) {
    genericSimulationRows = [];
    genericSimulationGroups = new Map();
    visualViewButton.disabled = true;
    simulationFileStatus.textContent = error.message;
    simulationFileStatus.classList.add('is-error');
    simulationResult.innerHTML = `<p class="graph-error">${escHtml(error.message)}</p>`;
  }
});
genericConditionColumn.addEventListener('change', () => {
  updateGenericConditionLabel();
  buildGenericSimulationData();
});
[genericTimeColumn, genericValueColumn].forEach((select) => {
  select.addEventListener('change', buildGenericSimulationData);
});
genericMetricColumn.addEventListener('change', () => {
  populateGenericMetricValues();
  buildGenericSimulationData();
});
genericMetricValue.addEventListener('change', buildGenericSimulationData);

simulationFile.addEventListener('change', () => handleSimulationFiles(simulationFile.files));
oilPredictionFile.addEventListener('change', () => handleOilPredictionFiles(oilPredictionFile.files));
oilPredictionSheet.addEventListener('change', () => {
  try {
    loadOilPredictionSheet(Number(oilPredictionSheet.value));
  } catch (error) {
    oilPredictionSettings.hidden = true;
    oilPredictionFileStatus.textContent = error.message;
    oilPredictionFileStatus.classList.add('is-error');
    oilPredictionResult.innerHTML = `<p class="graph-error">${escHtml(error.message)}</p>`;
  }
});
[oilPredictionMaterialColumn, oilPredictionTimeColumn, oilPredictionValueColumn].forEach((select) => select.addEventListener('change', updateOilPredictionMaterials));
oilPredictionForm.addEventListener('submit', runOilPrediction);
oilPredictionValidationFile.addEventListener('change', () => handleOilPredictionValidationFiles(oilPredictionValidationFile.files));
oilPredictionValidationMaterial.addEventListener('change', renderOilPredictionValidation);
oilPredictionValidationRun.addEventListener('click', renderOilPredictionValidation);
[oilPredictionChartXAxis, oilPredictionChartYAxis].forEach((select) => select.addEventListener('change', () => {
  const otherAxis = select === oilPredictionChartXAxis ? oilPredictionChartYAxis : oilPredictionChartXAxis;
  if (select.value === otherAxis.value) otherAxis.value = [...otherAxis.options].map((option) => option.value).find((value) => value !== select.value);
  renderOilPredictionChart();
}));
[oilPredictionMaterial, oilPredictionTime].forEach((input) => input.addEventListener('input', () => {
  handleOilPredictionConditionChange();
}));
['dragenter', 'dragover'].forEach((name) => oilPredictionDropZone.addEventListener(name, (event) => {
  event.preventDefault();
  oilPredictionDropZone.classList.add('is-dragging');
}));
['dragleave', 'drop'].forEach((name) => oilPredictionDropZone.addEventListener(name, (event) => {
  event.preventDefault();
  oilPredictionDropZone.classList.remove('is-dragging');
}));
oilPredictionDropZone.addEventListener('drop', (event) => handleOilPredictionFiles(event.dataTransfer.files));
oilPredictionDropZone.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    oilPredictionFile.click();
  }
});
simulationValidationFile.addEventListener('change', () => handleSimulationValidationFiles(simulationValidationFile.files));
predictionValidationFile.addEventListener('change', () => handlePredictionValidationFiles(predictionValidationFile.files));
predictionValidationTemperature.addEventListener('input', renderPredictionExternalValidation);
predictionFile.addEventListener('change', () => handlePredictionFiles(predictionFile.files));
['dragenter', 'dragover'].forEach((name) => predictionDropZone.addEventListener(name, (event) => {
  event.preventDefault();
  predictionDropZone.classList.add('is-dragging');
}));
['dragleave', 'drop'].forEach((name) => predictionDropZone.addEventListener(name, (event) => {
  event.preventDefault();
  predictionDropZone.classList.remove('is-dragging');
}));
predictionDropZone.addEventListener('drop', (event) => handlePredictionFiles(event.dataTransfer.files));
predictionDropZone.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    predictionFile.click();
  }
});
predictionForm.addEventListener('submit', (event) => {
  event.preventDefault();
  predictionChartPanel.hidden = true;
  const targetDay = Number(predictionTargetDay.value);
  const magnesiumDose = Number(predictionMagnesiumDose.value);
  const temperature = Number(predictionTemperature.value);
  if (!Number.isFinite(targetDay) || targetDay < 1 || targetDay > 365
      || !Number.isFinite(magnesiumDose) || magnesiumDose < 0 || magnesiumDose > 8
      || !Number.isFinite(temperature) || temperature < 10 || temperature > 35) {
    predictionResult.innerHTML = '<p class="graph-error">날짜는 1~365일, 마그네슘 농도는 0~8 mM, 평균 온도는 10~35°C 범위로 입력해 주세요.</p>';
    return;
  }
  stopPredictionAnimation();
  predictionTimeline = Array.from({ length: targetDay }, (_, index) => makePredictionPlant(predictionGroups, index + 1, magnesiumDose, temperature));
  if (!predictionTimeline.some(Boolean)) {
    predictionResult.innerHTML = '<p class="graph-error">예측에 사용할 수 있는 숫자 측정값을 찾지 못했습니다.</p>';
    predictionVisualButton.disabled = true;
    return;
  }
  predictionForecasts = [predictionTimeline[targetDay - 1]];
  predictionForecastConditions = { targetDay, magnesiumDose, temperature };
  predictionVisualMaxLength = Math.max(1, ...predictionTimeline.map((plant) => plant?.length ?? 0));
  renderPredictionResult(targetDay, magnesiumDose, temperature);
  predictionChartPanel.hidden = false;
  renderPredictionAxisChart();
  renderPredictionExternalValidation();
  predictionVisualButton.disabled = false;
  predictionVisual.hidden = true;
});
predictionVisualButton.addEventListener('click', () => {
  if (!predictionTimeline.length) return;
  stopPredictionAnimation();
  renderPredictionPlantAtDay(1);
  predictionVisual.hidden = false;
  predictionVisual.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
predictionVisualPlay.addEventListener('click', playPredictionAnimation);
predictionVisualPause.addEventListener('click', pausePredictionAnimation);
predictionVisualStop.addEventListener('click', stopPredictionAnimation);
predictionChartUpdate.addEventListener('click', renderPredictionAxisChart);
[predictionChartXAxis, predictionChartYAxis].forEach((select) => select.addEventListener('change', () => {
  if (!predictionChartPanel.hidden) renderPredictionAxisChart();
}));
['dragenter', 'dragover'].forEach((name) => simulationDropZone.addEventListener(name, (event) => {
  event.preventDefault();
  simulationDropZone.classList.add('is-dragging');
}));
['dragleave', 'drop'].forEach((name) => simulationDropZone.addEventListener(name, (event) => {
  event.preventDefault();
  simulationDropZone.classList.remove('is-dragging');
}));
simulationDropZone.addEventListener('drop', (event) => handleSimulationFiles(event.dataTransfer.files));
simulationDropZone.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    simulationFile.click();
  }
});

async function handleSimulationFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  simulationComparisonData = null;
  simulationValidationResults.replaceChildren();
  simulationSettings.hidden = true;
  visualViewButton.disabled = true;
  if (files.some((file) => !/\.(xlsx|xls)$/i.test(file.name))) {
    simulationFileStatus.textContent = '엑셀 파일(.xlsx, .xls)만 올릴 수 있습니다.';
    simulationFileStatus.classList.add('is-error');
    return;
  }
  try {
    simulationFileStatus.classList.remove('is-error');
    simulationFileStatus.textContent = `${files.length}개 엑셀 파일을 읽고 있습니다…`;
    const loadedWorkbooks = await Promise.all(files.map(async (file) => ({
      file,
      workbook: readExcelWorkbook(await file.arrayBuffer())
    })));
    const modes = loadedWorkbooks.map(({ file, workbook }) => isMagnesiumWorkbook(workbook, file.name) ? 'magnesium' : 'generic');
    if (new Set(modes).size > 1) throw new Error('마그네슘 실험 파일과 일반 흡착 실험 파일은 한 번에 섞어 올릴 수 없습니다. 같은 형식의 파일끼리 선택해 주세요.');
    if (modes[0] === 'magnesium') {
      simulationWorkbook = mergeMagnesiumWorkbooks(loadedWorkbooks);
      setSimulationMode('magnesium');
      simulationSheet.disabled = true;
      simulationSheet.innerHTML = simulationWorkbook.SheetNames.map((name, index) => `<option value="${index}">${escHtml(name)}</option>`).join('');
      buildSimulationData();
      simulationFileStatus.textContent = `${files.length}개 파일에서 ${simulationRows.length}개 처리군의 마그네슘 측정값을 합쳤습니다. 같은 처리군·기간의 값이 모두 반복 측정값으로 사용됩니다.`;
    } else {
      setSimulationMode('generic');
      if (loadedWorkbooks.length === 1) {
        simulationWorkbook = loadedWorkbooks[0].workbook;
        simulationSheet.innerHTML = simulationWorkbook.SheetNames.map((name, index) => `<option value="${index}">${escHtml(name)}</option>`).join('');
        simulationSheet.disabled = false;
        const firstDataSheet = findFirstGenericSheet(simulationWorkbook);
        if (firstDataSheet < 0) throw new Error('숫자 결과가 들어 있는 표를 찾지 못했습니다.');
        simulationSheet.value = String(firstDataSheet);
        loadGenericSimulationSheet(firstDataSheet);
      } else {
        simulationWorkbook = mergeGenericWorkbooks(loadedWorkbooks);
        simulationSheet.innerHTML = `<option value="0">여러 파일에서 합친 표</option>`;
        simulationSheet.value = '0';
        simulationSheet.disabled = true;
        loadGenericSimulationSheet(0);
        simulationFileStatus.textContent = `${files.length}개 파일의 같은 형식 표를 합쳐 ${genericSimulationRows.length}개 측정 행을 불러왔습니다.`;
      }
    }
    simulationFileStatus.classList.remove('is-error');
  } catch (error) {
    simulationRows = [];
    simulationGroups = {};
    genericSimulationRows = [];
    genericSimulationGroups = new Map();
    simulationSettings.hidden = true;
    visualViewButton.disabled = true;
    simulationFileStatus.textContent = error.message || '파일을 읽지 못했습니다.';
    simulationFileStatus.classList.add('is-error');
    simulationResult.innerHTML = `<p class="graph-error">${escHtml(error.message || '파일을 읽지 못했습니다.')}</p>`;
  }
}

function mergeMagnesiumWorkbooks(loadedWorkbooks) {
  const merged = { SheetNames: [], Sheets: {} };
  loadedWorkbooks.forEach(({ file, workbook }) => {
    workbook.SheetNames.forEach((sheetName) => {
      const mergedName = `${sheetName} · ${file.name}`;
      merged.SheetNames.push(mergedName);
      merged.Sheets[mergedName] = workbook.Sheets[sheetName];
    });
  });
  return merged;
}

function mergeGenericWorkbooks(loadedWorkbooks) {
  const selectedTables = loadedWorkbooks.map(({ file, workbook }) => {
    const sheetIndex = findFirstGenericSheet(workbook);
    if (sheetIndex < 0) throw new Error(`${file.name}에서 숫자 결과가 들어 있는 표를 찾지 못했습니다.`);
    const sheetName = workbook.SheetNames[sheetIndex];
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1, defval: '' });
    return { rows, normalizedOilRows: normalizeOilAbsorptionTable(rows) };
  });
  const oilTableCount = selectedTables.filter((table) => table.normalizedOilRows).length;
  let mergedRows;
  if (oilTableCount === selectedTables.length) {
    mergedRows = [
      ['흡착 물질', '시간', '측정 항목', '기름 흡수량(g)'],
      ...selectedTables.flatMap((table) => table.normalizedOilRows)
    ];
  } else {
    if (oilTableCount > 0) throw new Error('기름 흡착 표와 일반 표를 한 번에 합칠 수 없습니다. 같은 형식의 파일만 선택해 주세요.');
    const header = (selectedTables[0].rows[0] || []).map((cell) => String(cell ?? '').trim());
    if (!header.length || !header.some(Boolean)) throw new Error('각 파일의 첫 행에 같은 열 제목이 있어야 합니다.');
    const sameHeaders = selectedTables.every((table) => {
      const otherHeader = (table.rows[0] || []).map((cell) => String(cell ?? '').trim());
      return JSON.stringify(otherHeader) === JSON.stringify(header);
    });
    if (!sameHeaders) throw new Error('여러 파일을 합치려면 첫 행의 열 제목과 순서가 모두 같아야 합니다.');
    mergedRows = [header, ...selectedTables.flatMap((table) => table.rows.slice(1).filter((row) => row.some((cell) => String(cell ?? '').trim() !== '')))];
  }
  const sheetName = '여러 파일에서 합친 표';
  return { SheetNames: [sheetName], Sheets: { [sheetName]: XLSX.utils.aoa_to_sheet(mergedRows) } };
}

function isMagnesiumWorkbook(workbook, fileName = '') {
  const names = workbook.SheetNames.map((name) => name.toLowerCase());
  const hasMagnesium = /magnesium|마그네슘/i.test(fileName)
    || workbook.SheetNames.some((sheetName) => {
      const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1, defval: '' });
      return rows.slice(1, 30).some((row) => /증류수|자연드림|마그네슘|magnesium/i.test(String(row[2] ?? '')));
    });
  return hasMagnesium
    && names.length >= 3
    && names.some((name) => name.includes('잎') || name.includes('leaf'))
    && names.some((name) => name.includes('꽃') || name.includes('bud'));
}

function findFirstGenericSheet(workbook) {
  return workbook.SheetNames.findIndex((sheetName) => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1, defval: '' });
    if (normalizeOilAbsorptionTable(rows)) return true;
    if (rows.length < 2 || !rows[0]?.length) return false;
    return rows[0].some((_, column) => rows.slice(1).some((row) => Number.isFinite(parseSimulationNumber(row[column]))));
  });
}

function setSimulationMode(mode) {
  simulationMode = mode;
  const isGeneric = mode === 'generic';
  simulationExternalValidation.hidden = isGeneric;
  if (visualAnimationFrame) stopVisualAnimation();
  visualSimulation.hidden = true;
  simulationHoldoutDatasets = [];
  simulationReliabilityPanel.hidden = true;
  genericSimulationFields.hidden = !isGeneric;
  simulationFormulaPanel.hidden = isGeneric;
  simulationCondition.innerHTML = isGeneric ? '' : originalSimulationConditionOptions;
  simulationReliabilityMetric.innerHTML = isGeneric ? '<option value="1">결과값</option>' : originalSimulationReliabilityOptions;
  simulationCondition.closest('label').querySelector('span').textContent = isGeneric ? '실험 조건' : '마그네슘 처리군';
  simulationScreen.querySelector('.description').textContent = isGeneric
    ? '엑셀에서 실험 조건과 결과값을 골라 데이터 기반 모의 결과를 만들어 보세요.'
    : '같은 처리군과 기간의 반복 측정값을 재표집해 관측된 결과의 분포를 살펴보세요.';
  visualSimulation.querySelector('.visual-title').textContent = isGeneric ? '조건별 결과값 변화' : '처리군별 식물 생장';
  simulationDropZone.querySelector('strong').textContent = isGeneric
    ? '실험 데이터 엑셀 파일을 올려주세요'
    : '마그네슘 실험 데이터 엑셀 파일을 올려주세요';
  simulationSettings.querySelector('.settings-help').textContent = isGeneric
    ? '각 행을 한 번의 측정값으로 봅니다. 기름 흡착 표는 기름 흡수량만 사용하며, 같은 물질·시간의 반복값으로 평균 구간을 계산합니다.'
    : '3개 표를 자동으로 읽어 처리군별 생장 길이, 잎 수, 꽃봉오리 수를 연결합니다.';
  if (!isGeneric) simulationReliabilityPanel.querySelector('.reliability-intro').textContent = '시뮬레이션에서 만든 반복 결과가 서로 얼마나 비슷한지 살펴봐요. 아래에서 길이·잎 수·꽃봉오리 수 중 확인할 항목을 고르세요.';
  if (isGeneric) {
    simulationResult.innerHTML = '<p>분석할 표와 열을 확인한 뒤 시뮬레이션을 실행해 보세요.</p>';
    visualViewButton.disabled = true;
  }
}

function loadGenericSimulationSheet(sheetIndex) {
  const sheetName = simulationWorkbook.SheetNames[sheetIndex];
  const sheet = simulationWorkbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
  const oilAbsorptionTable = normalizeOilAbsorptionTable(rows);
  const preparedOilTable = /기름|오일|oil/i.test(String(rows[0]?.[3] ?? ''))
    && /흡수|흡착|absorb|adsorb|uptake/i.test(String(rows[0]?.[3] ?? ''))
    && /측정\s*항목|metric|variable/i.test(String(rows[0]?.[2] ?? ''));
  genericOilAbsorptionTable = Boolean(oilAbsorptionTable) || preparedOilTable;
  if (oilAbsorptionTable) {
    genericSimulationHeaders = ['흡착 물질', '시간', '측정 항목', '기름 흡수량(g)'];
    genericSimulationRows = oilAbsorptionTable;
  } else if (preparedOilTable) {
    genericSimulationHeaders = rows[0].map((header, index) => String(header || `열 ${index + 1}`));
    genericSimulationRows = rows.slice(1).filter((row) => row.some((cell) => String(cell ?? '').trim() !== ''));
  } else {
    if (rows.length < 2 || !rows[0].length) throw new Error('첫 행에 열 제목을 두고, 아래 행에 실험 데이터를 넣어 주세요.');
    genericSimulationHeaders = rows[0].map((header, index) => String(header || `열 ${index + 1}`));
    genericSimulationRows = rows.slice(1).filter((row) => row.some((cell) => String(cell ?? '').trim() !== ''));
  }
  if (!genericSimulationRows.length) throw new Error('선택한 표에 실험 데이터 행이 없습니다.');
  populateGenericSimulationColumns();
  simulationSettings.hidden = false;
  buildGenericSimulationData();
  simulationFileStatus.classList.remove('is-error');
  simulationFileStatus.textContent = genericOilAbsorptionTable
    ? `${sheetName} 표에서 기름 흡수량 측정값 ${genericSimulationRows.length}개만 추렸습니다. 물과 기름의 남은 양은 분석에서 제외합니다.`
    : `${sheetName} 표에서 ${genericSimulationRows.length}개 행을 불러왔습니다. 조건·기간·결과값 열을 필요에 따라 바꿔 보세요.`;
}

function normalizeOilAbsorptionTable(rows) {
  if (!Array.isArray(rows) || !rows.length) return null;
  const timeHeaderPattern = /^\s*\d+(?:\.\d+)?\s*(?:시간|시|hours?|hrs?|h)\s*$/i;
  const absorptionPattern = /(?:기름|오일|oil)[^\n]*(?:흡수|흡착|absor(?:b|pt)|adsorb|uptake)|(?:흡수|흡착|absor(?:b|pt)|adsorb|uptake)[^\n]*(?:기름|오일|oil)/i;
  const remainingPattern = /남은|잔량|잔여|잔류|잔존|remaining|residual/i;
  let headerIndex = -1;
  let timeColumns = [];
  let bestValueCount = 0;
  for (let rowIndex = 0; rowIndex < Math.min(rows.length, 100); rowIndex += 1) {
    const columns = (rows[rowIndex] || []).map((cell, column) => timeHeaderPattern.test(String(cell ?? '').trim()) ? column : -1).filter((column) => column >= 0);
    if (columns.length < 2 || columns[0] === 0) continue;
    const leftColumns = Array.from({ length: columns[0] }, (_, column) => column);
    const candidateLabel = (row) => leftColumns.map((column) => String(row[column] ?? '').trim()).filter(Boolean).join(' ');
    const candidateCount = rows.slice(rowIndex + 1).reduce((count, row) => {
      const label = candidateLabel(row);
      if (!absorptionPattern.test(label) || remainingPattern.test(label)) return count;
      return count + columns.filter((column) => Number.isFinite(parseSimulationNumber(row[column]))).length;
    }, 0);
    if (candidateCount > bestValueCount) {
      bestValueCount = candidateCount;
      headerIndex = rowIndex;
      timeColumns = columns;
    }
  }
  if (headerIndex < 0 || bestValueCount === 0) return null;

  const timeStart = timeColumns[0];
  const leftColumns = Array.from({ length: timeStart }, (_, column) => column);
  const labelText = (row) => leftColumns.map((column) => String(row[column] ?? '').trim()).filter(Boolean).join(' ');
  const candidateLabelColumns = leftColumns.map((column) => ({
    column,
    matches: rows.slice(headerIndex + 1).filter((row) => absorptionPattern.test(String(row[column] ?? '')) && !remainingPattern.test(String(row[column] ?? ''))).length
  })).sort((a, b) => b.matches - a.matches);
  if (!candidateLabelColumns.length || candidateLabelColumns[0].matches === 0) return null;

  const materialColumn = leftColumns.find((column) => /물질|재료|시료|소재|material|sample|adsorbent|sorbent/i.test(String((rows[headerIndex] || [])[column] ?? '')))
    ?? leftColumns[0];
  let currentMaterial = '';
  const normalized = [];
  rows.slice(headerIndex + 1).forEach((row) => {
    const materialValue = String(row[materialColumn] ?? '').trim();
    if (materialValue) currentMaterial = materialValue;
    const measurementLabel = labelText(row);
    if (!absorptionPattern.test(measurementLabel) || remainingPattern.test(measurementLabel)) return;
    const numericValues = timeColumns.map((column, index) => ({ time: String((rows[headerIndex] || [])[column] ?? `시간 ${index + 1}`).trim(), value: parseSimulationNumber(row[column]) }))
      .filter((item) => Number.isFinite(item.value));
    numericValues.forEach(({ time, value }) => {
      normalized.push([currentMaterial || '(물질 없음)', time, measurementLabel, value]);
    });
  });
  return normalized.length ? normalized : null;
}

function populateGenericSimulationColumns() {
  const rows = genericSimulationRows;
  const width = genericSimulationHeaders.length;
  const numericCounts = Array.from({ length: width }, (_, column) => rows.reduce((count, row) => count + (Number.isFinite(parseSimulationNumber(row[column])) ? 1 : 0), 0));
  const numericColumns = numericCounts.map((count, column) => count ? column : -1).filter((column) => column >= 0);
  const materialPattern = /흡착\s*물질|흡착제|흡착재|흡수\s*물질|흡수재|재료|물질|adsorbent|sorbent|material/i;
  const conditionPattern = /조건|처리|그룹|군$|농도|흡착\s*물질|흡착제|흡착재|흡수\s*물질|재료|물질|dose|treat|group|condition|sample|adsorbent|sorbent|material/i;
  const timePattern = /기간|시간|날짜|일차|시점|측정일|day|date|time|period/i;
  const absorbedPattern = /흡수량|흡착량|흡수한|흡착한|흡수된|흡착된|흡수|흡착|제거량|absorbed|adsorbed|uptake|removal/i;
  const remainingPattern = /남은|잔량|잔여|잔류|잔존|remaining|residual/i;
  const timeIndex = genericSimulationHeaders.findIndex((header) => timePattern.test(header));
  const absorbedColumns = numericColumns.filter((column) => absorbedPattern.test(genericSimulationHeaders[column]) && !remainingPattern.test(genericSimulationHeaders[column]));
  const oilAbsorbedColumns = absorbedColumns.filter((column) => /기름|오일|oil/i.test(genericSimulationHeaders[column]));
  const resultColumns = oilAbsorbedColumns.length ? oilAbsorbedColumns : absorbedColumns.length ? absorbedColumns : numericColumns;
  let resultIndex = resultColumns.find((column) => absorbedPattern.test(genericSimulationHeaders[column]) && !remainingPattern.test(genericSimulationHeaders[column]));
  if (resultIndex === undefined) resultIndex = resultColumns.find((column) => /결과|측정|값|길이|높이|수량|개수|무게|양|result|measure|value|length|height|weight|count/i.test(genericSimulationHeaders[column]));
  if (resultIndex === undefined) resultIndex = resultColumns.at(-1) ?? -1;
  const metricColumns = findGenericMetricColumns(rows, numericCounts);
  genericMetricFields.hidden = metricColumns.length === 0;
  genericMetricColumn.innerHTML = metricColumns.map((column) => `<option value="${column}">${escHtml(genericSimulationHeaders[column])}</option>`).join('');
  if (metricColumns.length) {
    const preferredMetricColumn = metricColumns.find((column) => /측정\s*항목|항목|변수|지표|metric|variable|item/i.test(genericSimulationHeaders[column])) ?? metricColumns[0];
    genericMetricColumn.value = String(preferredMetricColumn);
    populateGenericMetricValues();
  }
  let conditionIndex = genericSimulationHeaders.findIndex((header) => materialPattern.test(header));
  if (conditionIndex < 0) conditionIndex = genericSimulationHeaders.findIndex((header) => conditionPattern.test(header));
  if (conditionIndex < 0) {
    conditionIndex = genericSimulationHeaders.findIndex((_, column) => column !== timeIndex && column !== resultIndex && numericCounts[column] < rows.length && new Set(rows.map((row) => String(row[column] ?? '').trim()).filter(Boolean)).size > 1);
  }
  genericConditionColumn.innerHTML = '<option value="-1">조건 구분 없이 전체 자료</option>' + genericSimulationHeaders.map((header, index) => `<option value="${index}" ${index === conditionIndex ? 'selected' : ''}>${escHtml(header)}</option>`).join('');
  genericTimeColumn.innerHTML = '<option value="-1">기간 구분 없이 전체 자료</option>' + genericSimulationHeaders.map((header, index) => `<option value="${index}" ${index === timeIndex ? 'selected' : ''}>${escHtml(header)}</option>`).join('');
  genericValueColumn.innerHTML = resultColumns.map((index) => `<option value="${index}" ${index === resultIndex ? 'selected' : ''}>${escHtml(genericSimulationHeaders[index])}</option>`).join('');
  updateGenericConditionLabel();
  if (!resultColumns.length) throw new Error('숫자로 된 결과값 열을 찾지 못했습니다.');
}
function findGenericMetricColumns(rows, numericCounts) {
  const headerPattern = /측정\s*항목|항목|변수|지표|metric|variable|item/i;
  const targetPattern = /흡수|흡착|absorb|adsorb|uptake/i;
  const remainingPattern = /남은|잔량|잔여|잔류|잔존|remaining|residual/i;
  return genericSimulationHeaders.map((header, column) => {
    const values = [...new Set(rows.map((row) => String(row[column] ?? '').trim()).filter(Boolean))];
    const hasTarget = values.some((value) => targetPattern.test(value));
    const hasRemaining = values.some((value) => remainingPattern.test(value));
    const labeledHeader = headerPattern.test(header);
    return values.length > 1 && numericCounts[column] < rows.length && (labeledHeader || (hasTarget && hasRemaining)) ? column : -1;
  }).filter((column) => column >= 0);
}

function populateGenericMetricValues() {
  if (genericMetricColumn.value === '') return;
  const column = Number(genericMetricColumn.value);
  const values = [...new Set(genericSimulationRows.map((row) => String(row[column] ?? '').trim()).filter(Boolean))];
  const selected = genericMetricValue.value;
  const targetValue = values.find((value) => /흡수|흡착|absorb|adsorb|uptake/i.test(value) && !/남은|잔량|잔여|잔류|잔존|remaining|residual/i.test(value));
  genericMetricValue.innerHTML = values.map((value) => `<option value="${escHtml(value)}">${escHtml(value)}</option>`).join('');
  if (values.includes(selected)) genericMetricValue.value = selected;
  else if (targetValue) genericMetricValue.value = targetValue;
}
function updateGenericConditionLabel() {
  if (!genericConditionColumn) return;
  const column = Number(genericConditionColumn.value);
  const header = column >= 0 ? genericSimulationHeaders[column] || '' : '';
  const label = genericConditionColumn.closest('label')?.querySelector('span');
  if (label) label.textContent = /흡착\s*물질|흡착제|흡착재|흡수\s*물질|흡수재|재료|물질|adsorbent|sorbent|material/i.test(header)
    ? '흡착 물질 종류 열'
    : '실험 조건 열 (선택)';
}
function parseSimulationNumber(value) {
  const text = String(value ?? '').replaceAll(',', '').trim();
  return text === '' ? NaN : Number(text);
}

function getGenericDayNumber(value) {
  const text = String(value ?? '').trim();
  if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}/.test(text) || /^\d{1,2}[-/]\d{1,2}[-/]\d{2,4}/.test(text)) {
    const dateValue = Date.parse(text);
    if (Number.isFinite(dateValue)) return dateValue / 86400000;
  }
  const dayMatch = text.match(/-?\d+(?:\.\d+)?/);
  if (dayMatch) return Number(dayMatch[0]);
  const dateValue = Date.parse(text);
  return Number.isFinite(dateValue) ? dateValue / 86400000 : NaN;
}

function buildGenericSimulationData() {
  if (!genericSimulationRows.length || genericValueColumn.value === '') return;
  if (visualAnimationFrame) stopVisualAnimation();
  visualSimulation.hidden = true;
  simulationHoldoutDatasets = [];
  simulationReliabilityPanel.hidden = true;
  const conditionColumn = Number(genericConditionColumn.value);
  const timeColumn = Number(genericTimeColumn.value);
  const valueColumn = Number(genericValueColumn.value);
  const metricColumn = genericMetricFields.hidden || genericMetricColumn.value === '' ? -1 : Number(genericMetricColumn.value);
  const selectedMetric = genericMetricValue.value;
  const filterMetricRows = metricColumn >= 0 && selectedMetric !== '';
  const absorbedPattern = /흡수량|흡착량|흡수한|흡착한|흡수된|흡착된|흡수|흡착|제거량|absorbed|adsorbed|uptake|removal/i;
  const remainingPattern = /남은|잔량|잔여|잔류|잔존|remaining|residual/i;
  const oilPattern = /기름|오일|oil/i;
  const measurementHeaderPattern = /양|량|물|기름|오일|흡수|흡착|제거|amount|quantity|volume|mass|weight|oil|water|absorbed|adsorbed|uptake|residual|remaining/i;
  const identifierPattern = /번호|반복|회차|순번|시료\s*id|sample\s*id|trial\s*id/i;
  const numericCounts = genericSimulationHeaders.map((_, column) => genericSimulationRows.reduce((count, row) => count + (Number.isFinite(parseSimulationNumber(row[column])) ? 1 : 0), 0));
  const wideMetricColumns = genericSimulationHeaders.map((header, column) => ({ header, column }))
    .filter(({ header, column }) => column !== timeColumn && column !== conditionColumn && column !== metricColumn
      && numericCounts[column] > 0 && measurementHeaderPattern.test(header) && !identifierPattern.test(header));
  const absorbedWideColumns = wideMetricColumns.filter(({ header }) => absorbedPattern.test(header) && !remainingPattern.test(header));
  const oilAbsorbedWideColumns = absorbedWideColumns.filter(({ header }) => oilPattern.test(header));
  const targetWideColumns = oilAbsorbedWideColumns.length ? oilAbsorbedWideColumns : absorbedWideColumns.length ? absorbedWideColumns : [{ header: genericSimulationHeaders[valueColumn], column: valueColumn }];
  const normalizedRows = [];
  let currentCategory = '';
  let currentDay = '';
  let currentMetric = '';
  genericSimulationRows.forEach((row) => {
    if (metricColumn >= 0 && String(row[metricColumn] ?? '').trim()) currentMetric = String(row[metricColumn]).trim();
    if (conditionColumn >= 0 && String(row[conditionColumn] ?? '').trim()) currentCategory = String(row[conditionColumn]).trim();
    if (timeColumn >= 0 && String(row[timeColumn] ?? '').trim()) currentDay = String(row[timeColumn]).trim();

    const expandedMetrics = filterMetricRows
      ? [{ metric: currentMetric, value: parseSimulationNumber(row[valueColumn]) }]
      : (absorbedWideColumns.length ? wideMetricColumns : [{ header: genericSimulationHeaders[valueColumn], column: valueColumn }])
        .map(({ header, column }) => ({ metric: header, column, value: parseSimulationNumber(row[column]) }));
    const selectedMetrics = filterMetricRows
      ? expandedMetrics
      : expandedMetrics.filter((item) => targetWideColumns.some((target) => target.column === item.column));
    selectedMetrics.forEach((item) => {
      if (!Number.isFinite(item.value)) return;
      normalizedRows.push({
        category: conditionColumn < 0 ? '전체 데이터' : currentCategory || '(조건 없음)',
        day: timeColumn < 0 ? '전체 기간' : currentDay || '(기간 없음)',
        metric: filterMetricRows ? currentMetric : item.metric,
        value: item.value
      });
    });
  });
  if (!normalizedRows.length) {
    simulationRows = [];
    genericSimulationGroups = new Map();
    visualViewButton.disabled = true;
    simulationFileStatus.textContent = '선택한 시간·흡착 물질·흡착량 항목에 해당하는 측정 행이 없습니다.';
    simulationFileStatus.classList.add('is-error');
    simulationResult.innerHTML = '<p class="graph-error">시간, 흡착 물질, 흡수·흡착량 항목을 확인해 주세요.</p>';
    return;
  }

  const categories = new Map();
  const dayOrder = [];
  normalizedRows.forEach(({ category, day, value }) => {
    if (!categories.has(category)) categories.set(category, new Map());
    const days = categories.get(category);
    if (!days.has(day)) days.set(day, []);
    days.get(day).push(value);
    if (!dayOrder.includes(day)) dayOrder.push(day);
  });
  genericSimulationGroups = categories;
  genericSimulationDays = dayOrder;
  const numericDays = genericSimulationDays.map(getGenericDayNumber);
  const canUseActualTime = numericDays.every(Number.isFinite) && new Set(numericDays).size === numericDays.length;
  genericSimulationDayPositions = new Map(genericSimulationDays.map((label, index) => [label, canUseActualTime ? numericDays[index] : index]));
  genericSimulationMetricLabel = normalizedRows[0].metric;
  const selectedCategory = simulationCondition.value;
  simulationCondition.innerHTML = [...categories.keys()].map((category) => `<option value="${escHtml(category)}">${escHtml(category)}</option>`).join('');
  if (categories.has(selectedCategory)) simulationCondition.value = selectedCategory;
  simulationRows = [...categories.keys()];
  const selectedDay = simulationDay.value;
  simulationDay.innerHTML = genericSimulationDays.map((day) => `<option value="${escHtml(day)}">${escHtml(day)}</option>`).join('');
  if (genericSimulationDayPositions.has(selectedDay)) simulationDay.value = selectedDay;
  simulationSettings.hidden = false;
  visualViewButton.disabled = false;
  simulationResult.innerHTML = '<p>조건과 기간을 확인하고 시뮬레이션을 실행해 보세요.</p>';
  const metricStatus = filterMetricRows || absorbedWideColumns.length ? `측정 항목 ‘${genericSimulationMetricLabel}’만 행으로 정리해 ` : '';
  simulationFileStatus.classList.remove('is-error');
  simulationFileStatus.textContent = genericOilAbsorptionTable
    ? `기름 흡수량 측정값 ${normalizedRows.length}개만 분석합니다. 물과 기름의 남은 양은 제외했으며, ${categories.size}개 흡착 물질과 ${genericSimulationDays.length}개 기간으로 정리했습니다.`
    : `${metricStatus}${normalizedRows.length}개 측정 행을 ${categories.size}개 흡착 물질/조건, ${genericSimulationDays.length}개 기간으로 정리했습니다.`;
}
function loadSimulationSheet(sheetIndex) {
  const sheetName = simulationWorkbook.SheetNames[sheetIndex];
  const sheet = simulationWorkbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
  if (rows.length < 2 || rows[0].length < 4) {
    simulationRows = [];
    simulationFileStatus.textContent = `${sheetName} 표에는 필요한 실험 열이 부족합니다.`;
    simulationFileStatus.classList.add('is-error');
    return;
  }
  simulationHeaders = rows[0].map((header, index) => String(header || `열 ${index + 1}`));
  simulationRows = rows.slice(1);
  populateSimulationColumns();
  simulationFileStatus.classList.remove('is-error');
  simulationFileStatus.textContent = `${sheetName} 표를 사용합니다. (${simulationRows.length}개 실험 행)`;
  simulationResult.innerHTML = '<p>시뮬레이션 횟수를 정하고 실행해 보세요.</p>';
}

function buildSimulationData() {
  simulationGroups = {};
  const daySet = new Set();
  simulationWorkbook.SheetNames.forEach((sheetName) => {
    const sheet = simulationWorkbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
    const metric = sheetName.includes('잎') ? 'leaves' : sheetName.includes('꽃') ? 'buds' : 'length';
    const categoryColumn = 2;
    const metricColumn = 3;
    if (!rows.some((row) => row.length > metricColumn)) return;
    let currentDay = '';
    rows.slice(1).forEach((row) => {
      if (String(row[0] ?? '').trim() !== '') currentDay = String(row[0]).trim();
      if (currentDay) daySet.add(currentDay);
      const category = categoryKey(row[categoryColumn]);
      const rawValue = String(row[metricColumn] ?? '').trim();
      const noBudMarker = /^(?:-|—|없음|없다|미발생)$/i.test(rawValue);
      const value = metric === 'buds' && (!rawValue || noBudMarker)
        ? 0
        : Number(rawValue.replaceAll(',', ''));
      if (!category || !currentDay || !Number.isFinite(value)) return;
      if (!simulationGroups[category]) simulationGroups[category] = { length: {}, leaves: {}, buds: {} };
      if (!simulationGroups[category][metric][currentDay]) simulationGroups[category][metric][currentDay] = [];
      simulationGroups[category][metric][currentDay].push(value);
    });
  });
  Object.values(simulationGroups).forEach((group) => {
    const observedDays = new Set([...Object.keys(group.length), ...Object.keys(group.leaves)]);
    observedDays.forEach((day) => {
      if (!group.buds[day]?.length) group.buds[day] = [0];
    });
  });
  simulationRows = Object.keys(simulationGroups);
  const days = [...daySet];
  const dayLabels = days.length ? days : ['전체 기간'];
  simulationDay.innerHTML = dayLabels.map((day) => `<option value="${escHtml(day)}">${escHtml(day)}</option>`).join('');
  simulationSettings.hidden = false;
  simulationExternalValidation.hidden = false;
  visualViewButton.disabled = false;
  simulationFileStatus.classList.remove('is-error');
  simulationFileStatus.textContent = `${simulationWorkbook.SheetNames.length}개 표에서 생장 길이·잎 수·꽃봉오리 수 데이터를 연결했습니다.`;
  simulationResult.innerHTML = '<p>마그네슘 처리군과 시뮬레이션 횟수를 정하고 실행해 보세요.</p>';
}

function findCategoryColumn(rows) {
  const width = Math.max(...rows.slice(0, 20).map((row) => row.length), 0);
  let bestColumn = -1, bestScore = 0;
  for (let column = 0; column < width; column += 1) {
    const score = rows.slice(0, 30).filter((row) => Boolean(categoryKey(row[column]))).length;
    if (score > bestScore) { bestScore = score; bestColumn = column; }
  }
  return bestColumn;
}

function findMetricColumn(rows, metric) {
  const keywords = metric === 'length' ? ['생장', '길이', 'height', 'length'] : metric === 'leaves' ? ['잎 수', '잎수', 'leaf', 'leaves'] : ['꽃봉오리', '봉오리', 'bud', 'buds'];
  const headerIndex = rows.slice(0, 3).findIndex((row) => row.some((cell) => keywords.some((keyword) => String(cell).toLowerCase().includes(keyword))));
  if (headerIndex >= 0) return rows[headerIndex].findIndex((cell) => keywords.some((keyword) => String(cell).toLowerCase().includes(keyword)));
  const width = Math.max(...rows.map((row) => row.length), 0);
  for (let column = width - 1; column >= 0; column -= 1) {
    if (rows.slice(2).some((row) => Number.isFinite(Number(row[column])))) return column;
  }
  return -1;
}

function populateSimulationColumns() {
  const fields = [
    [magnesiumColumn, ['마그네슘', 'magnesium', '투입량', '양']],
    [lengthColumn, ['생장', '길이', 'height', 'length']],
    [leavesColumn, ['잎', 'leaf', 'leaves']],
    [budsColumn, ['꽃봉오리', '봉오리', 'bud', 'buds']]
  ];
  fields.forEach(([select, keywords]) => {
    if (!select) return;
    const detected = simulationHeaders.findIndex((header) => keywords.some((keyword) => header.toLowerCase().includes(keyword)));
    select.innerHTML = simulationHeaders.map((header, index) => `<option value="${index}" ${index === (detected >= 0 ? detected : 0) ? 'selected' : ''}>${escHtml(header)}</option>`).join('');
  });
}

function numericPairs(columnIndex) {
  return simulationRows.map((row) => [Number(String(row[Number(magnesiumColumn.value)] ?? '').replaceAll(',', '').trim()), Number(String(row[columnIndex] ?? '').replaceAll(',', '').trim())]).filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y));
}

function makeGenericSimulationModel(category, day) {
  const categoryDays = genericSimulationGroups.get(category);
  if (!categoryDays) return null;
  const dayEntries = [...categoryDays.entries()]
    .filter(([, values]) => values.length)
    .map(([label, values]) => ({ label, values, position: genericSimulationDayPositions.get(label) }))
    .filter((entry) => Number.isFinite(entry.position))
    .sort((a, b) => a.position - b.position);
  const exactValues = categoryDays.get(day) || [];
  let sourceValues = exactValues;
  let variationGroups = exactValues.length > 1 ? [exactValues] : [];
  let sourceScope = 'selected-day';
  let mean = exactValues.length ? averageValues(exactValues) : NaN;

  if (!exactValues.length && !genericOilAbsorptionTable) {
    const targetPosition = genericSimulationDayPositions.get(day);
    const before = dayEntries.filter((entry) => entry.position < targetPosition).at(-1);
    const after = dayEntries.find((entry) => entry.position > targetPosition);
    if (before && after) {
      const ratio = (targetPosition - before.position) / (after.position - before.position);
      mean = averageValues(before.values) + (averageValues(after.values) - averageValues(before.values)) * ratio;
      sourceValues = [...before.values, ...after.values];
      variationGroups = [before.values, after.values].filter((values) => values.length > 1);
      sourceScope = 'interpolated-days';
    } else {
      const nearest = dayEntries.reduce((best, entry) => !best || Math.abs(entry.position - targetPosition) < Math.abs(best.position - targetPosition) ? entry : best, null);
      if (nearest) {
        mean = averageValues(nearest.values);
        sourceValues = nearest.values;
        variationGroups = nearest.values.length > 1 ? [nearest.values] : [];
        sourceScope = 'nearest-day';
      }
    }
  }
  if (!sourceValues.length || !Number.isFinite(mean)) return null;

  let squaredResiduals = 0;
  let degreesOfFreedom = 0;
  variationGroups.forEach((values) => {
    const groupMean = averageValues(values);
    squaredResiduals += values.reduce((sum, value) => sum + (value - groupMean) ** 2, 0);
    degreesOfFreedom += values.length - 1;
  });
  const spread = degreesOfFreedom ? Math.sqrt(squaredResiduals / degreesOfFreedom) : 0;
  const nonNegative = sourceValues.every((value) => value >= 0);
  return {
    mean,
    spread,
    sourceValues,
    sourceScope,
    nonNegative,
    integerMetric: sourceValues.every(Number.isInteger),
    distribution: nonNegative && mean > 0 ? 'lognormal' : 'normal'
  };
}

function simulateGenericValue(model) {
  if (!model.spread) return model.mean;
  const u1 = Math.max(Math.random(), Number.EPSILON);
  const u2 = Math.random();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  let value;
  if (model.distribution === 'lognormal') {
    const logVariance = Math.log1p((model.spread / model.mean) ** 2);
    value = Math.exp(Math.log(model.mean) - logVariance / 2 + Math.sqrt(logVariance) * z);
  } else {
    value = model.mean + model.spread * z;
  }
  if (model.nonNegative) value = Math.max(0, value);
  if (model.integerMetric) {
    const lower = Math.floor(value);
    value = lower + (Math.random() < value - lower ? 1 : 0);
  }
  return value;
}
function runGenericSimulation(count) {
  const category = simulationCondition.value;
  const day = simulationDay.value;
  const model = makeGenericSimulationModel(category, day);
  if (!model) {
    simulationResult.innerHTML = '<p class="graph-error">선택한 조건과 기간에 숫자 결과가 없습니다.</p>';
    return;
  }
  const results = Array.from({ length: count }, () => genericOilAbsorptionTable
    ? simulateBootstrapMean({ values: model.sourceValues })
    : simulateGenericValue(model));
  const mean = averageValues(results);
  const sourceMean = averageValues(model.sourceValues);
  const difference = mean - sourceMean;
  const format = (value) => Number(value).toFixed(2);
  const withinFiveCount = countWithinPercent(results, sourceMean, 0.05);
  const withinFiveSummary = `<div><span>오차율 5% 이내 모의값</span><strong>${withinFiveCount === null ? '계산 불가 (원본 평균 0)' : `${withinFiveCount}개 / ${results.length}회`}</strong></div>`;
  const sourceScopeNote = model.sourceScope === 'selected-day'
    ? `${day}의 원본 측정값 ${model.sourceValues.length}개를 기준으로 사용했습니다.`
    : model.sourceScope === 'interpolated-days'
      ? `${day}의 값은 앞뒤 기간 측정값을 직선으로 이어 추정했습니다.`
      : `${day}에 해당하는 측정값이 없어 가장 가까운 기간의 원본 ${model.sourceValues.length}개를 사용했습니다.`;
  const dataLimitNote = model.sourceValues.length < 2
    ? '원본 측정값이 1개라 해당 값을 기준으로 모의 결과를 만들었습니다. 결과는 표시하지만, 값의 퍼짐이나 평균의 추정 구간은 계산할 수 없습니다.'
    : model.spread === 0
      ? '원본 반복 측정값이 모두 같아 모의 결과도 같습니다. 이 자료만으로는 결과의 변동 폭을 추정할 수 없습니다.'
      : '';
  const distributionName = model.distribution === 'lognormal' ? '평균과 표준편차를 맞춘 로그정규분포' : '평균과 표준편차를 사용한 정규분포';
  const formulaNote = genericOilAbsorptionTable
    ? `원본 기름 흡수량 ${model.sourceValues.length}개를 매회 같은 개수만큼 복원 추출해 평균을 계산합니다. 재표집 ${count}회는 새 실험 ${count}회가 아닙니다.`
    : `모의값은 μ ${Number(model.mean).toFixed(2)}, 반복 측정 표준편차 σ ${Number(model.spread).toFixed(2)}의 ${distributionName}에서 생성합니다. 횟수가 많아질수록 모의 평균이 μ에 가까워지는 것은 정상이며, 실험 정확도를 증명하지 않습니다.`;
  const bootstrapRangeSummary = genericOilAbsorptionTable
    ? `<div><span>95% 부트스트랩 구간</span><strong>${model.sourceValues.length < 2 ? '측정값 1개라 계산 불가' : `${format(getPercentile(results, 0.025))}–${format(getPercentile(results, 0.975))}`}</strong></div>`
    : '';
  const genericComparisonNote = genericOilAbsorptionTable
    ? `${sourceScopeNote} 원본 측정값을 복원 추출해 재표집 평균 분포를 계산합니다. 재표집 횟수는 새 실험 횟수나 정확도 점수가 아닙니다.`
    : `${sourceScopeNote} ${formulaNote} 오차율은 |모의값 − 원본 평균| ÷ |원본 평균| × 100으로 계산하며, 이 개수는 예측 정확도 점수가 아닙니다.`;
  const genericComparisonTitle = genericOilAbsorptionTable ? '원본과 재표집 평균 분포' : `${genericSimulationMetricLabel} 원본과 모의값 비교`;
  const genericSimulationAverageLabel = genericOilAbsorptionTable ? '재표집 평균의 평균' : '모의값 평균';
  const genericSourceCenterLabel = genericOilAbsorptionTable ? '원본 평균' : '모델 중심값 μ';
  const genericSimulatedValueLabel = genericOilAbsorptionTable ? '부트스트랩 평균' : '모의값';
  const holdoutSummary = '';
  const holdoutDetails = '';

  simulationResult.innerHTML = `<div class="simulation-summary generic-simulation-summary"><div><span>실험 조건</span><strong>${escHtml(category)}</strong></div><div><span>기간</span><strong>${escHtml(day)}</strong></div><div><span>${genericSimulationAverageLabel}</span><strong>${format(mean)}</strong></div><div><span>결과값</span><strong>${escHtml(genericSimulationMetricLabel)}</strong></div><div><span>${genericSourceCenterLabel}</span><strong>${format(model.mean)}</strong></div></div><p class="simulation-formula-caveat">${escHtml(formulaNote)}</p><button type="button" class="simulation-values-toggle" aria-controls="simulation-values-list" aria-expanded="true">${genericSimulatedValueLabel} 보기/숨기기</button><p id="simulation-values-list" class="simulation-values">${results.slice(0, 100).map((value, index) => `<span>${index + 1}회: ${format(value)}</span>`).join('')}</p><section class="simulation-comparison" aria-labelledby="generic-comparison-title"><div class="simulation-comparison-heading"><div><p class="step-label">ORIGINAL DATA VS SIMULATION</p><h2 id="generic-comparison-title">${escHtml(genericComparisonTitle)}</h2></div></div><p class="simulation-comparison-note">${escHtml(genericComparisonNote)}</p><div class="simulation-comparison-summary"><div><span>원본 평균</span><strong>${format(sourceMean)}</strong></div><div><span>${genericSimulationAverageLabel}</span><strong>${format(mean)}</strong></div><div><span>평균 차이</span><strong>${difference > 0 ? '+' : ''}${format(difference)}</strong></div>${bootstrapRangeSummary}${withinFiveSummary}${holdoutSummary}<div><span>실측값 · 재표집 횟수</span><strong>${model.sourceValues.length}개 · ${results.length}회</strong></div></div><div class="simulation-comparison-chart" id="generic-comparison-chart"></div><div class="simulation-comparison-values"><section><h3>원본 측정값 <span>${model.sourceValues.length}개</span></h3><div class="simulation-comparison-chips">${model.sourceValues.slice(0, 100).map((value, index) => `<span>${index + 1}. ${format(value)}</span>`).join('')}</div></section><section><h3>${genericSimulatedValueLabel} <span>${results.length}회</span></h3><div class="simulation-comparison-chips">${results.slice(0, 100).map((value, index) => `<span>${index + 1}회. ${format(value)}</span>`).join('')}</div></section>${holdoutDetails}</div></section>`;
  const chart = document.querySelector('#generic-comparison-chart');
  chart.innerHTML = makeSimulationComparisonChart(model.sourceValues, results, format, genericSimulationMetricLabel, genericOilAbsorptionTable ? '부트스트랩 평균' : '모의값');
  addSimulationValuesToggle();
  if (dataLimitNote) {
    const note = document.createElement('p');
    note.className = 'simulation-formula-caveat';
    note.textContent = dataLimitNote;
    simulationResult.querySelector('.simulation-values-toggle').before(note);
  }

  renderSimulationHoldoutCheck([{ label: genericSimulationMetricLabel, values: model.sourceValues }]);
}

async function handleSimulationValidationFile(file) {
  if (!file) return;
  simulationValidationGroups = null;
  simulationValidationResults.replaceChildren();
  simulationExternalValidation.hidden = false;
  simulationValidationStatus.classList.remove('is-error');
  if (!/\.(xlsx|xls)$/i.test(file.name)) {
    simulationValidationStatus.textContent = '검증 자료는 엑셀 파일(.xlsx, .xls)로 선택해 주세요.';
    simulationValidationStatus.classList.add('is-error');
    return;
  }
  try {
    const workbook = readExcelWorkbook(await file.arrayBuffer());
    if (!isMagnesiumWorkbook(workbook, file.name)) throw new Error('현재 독립 비교는 마그네슘 실험 형식의 엑셀 파일을 지원합니다.');
    simulationValidationGroups = readSimulationValidationData(workbook);
    if (!Object.keys(simulationValidationGroups).length) throw new Error('처리군, 날짜, 숫자 측정값을 읽지 못했습니다.');
    if (measurementSignature(simulationValidationGroups) === measurementSignature(simulationGroups)) throw new Error('학습에 사용한 자료와 같은 측정값입니다. 별도로 수행한 반복 실험 자료를 선택해 주세요.');
    simulationValidationStatus.textContent = `${file.name}을 독립 검증 자료로 읽었습니다. 학습 자료에는 추가하지 않았습니다.`;
    renderSimulationExternalValidation();
  } catch (error) {
    simulationValidationGroups = null;
    simulationValidationStatus.textContent = error.message || '검증 파일을 읽지 못했습니다.';
    simulationValidationStatus.classList.add('is-error');
  }
}

function readSimulationValidationData(workbook) {
  const groups = {};
  workbook.SheetNames.forEach((sheetName) => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1, defval: '' });
    const metric = /잎|leaf/i.test(sheetName) ? 'leaves'
      : /꽃|bud|flower/i.test(sheetName) ? 'buds'
        : /길이|생장|height|length/i.test(sheetName) ? 'length' : '';
    if (!metric || rows.length < 2) return;
    let currentDay = '';
    rows.slice(1).forEach((row) => {
      if (String(row[0] ?? '').trim()) currentDay = String(row[0]).trim();
      const day = parseDayValue(currentDay);
      const category = categoryKey(row[2]);
      const raw = String(row[3] ?? '').trim();
      const noCount = /^(?:-|—|없음|없다|미발생)$/i.test(raw);
      const value = metric === 'buds' && (!raw || noCount) ? 0 : parseSimulationNumber(raw);
      if (!category || !Number.isFinite(day) || !Number.isFinite(value)) return;
      groups[category] ||= { length: {}, leaves: {}, buds: {} };
      groups[category][metric][day] ||= [];
      groups[category][metric][day].push(value);
    });
  });
  return groups;
}

function measurementSignature(groups) {
  const signature = Object.keys(groups).sort().map((category) => {
    const metrics = groups[category];
    return [category, Object.keys(metrics).sort().map((metric) => {
      const series = metrics[metric];
      const points = Array.isArray(series)
        ? series.map((point) => [point.day, (point.values || [point.value]).slice().sort((a, b) => a - b)])
        : Object.entries(series).map(([day, values]) => [Number(day), values.slice().sort((a, b) => a - b)]);
      points.sort((left, right) => Number(left[0]) - Number(right[0]));
      return [metric, points];
    })];
  });
  return JSON.stringify(signature);
}

function renderSimulationExternalValidation() {
  if (!simulationValidationGroups || !simulationComparisonData) return;
  if (measurementSignature(simulationValidationGroups) === measurementSignature(simulationGroups)) {
    simulationValidationResults.innerHTML = '<p class="reliability-alert is-neutral"><strong>학습 자료와 같은 측정값이라 독립 검증으로 볼 수 없습니다.</strong><span>별도로 수행한 반복 실험 자료를 사용하세요.</span></p>';
    return;
  }
  const category = categoryKey(simulationComparisonData.magnesiumAmount);
  const day = parseDayValue(simulationComparisonData.day);
  const categoryData = simulationValidationGroups[category];
  const metrics = [
    ['length', '생장 길이'], ['leaves', '잎 수'], ['buds', '꽃봉오리 수']
  ];
  const rows = metrics.map(([metric, label]) => {
    const actuals = categoryData?.[metric]?.[day] || [];
    const predicted = averageValues(simulationComparisonData.results.map((result) => result[metric]));
    if (!actuals.length) return `<tr><th scope="row">${label}</th><td colspan="7">같은 처리군·${day}일차 측정값 없음</td></tr>`;
    const actualMean = averageValues(actuals);
    const errors = actuals.map((actual) => predicted - actual);
    const mae = averageValues(errors.map(Math.abs));
    const rmse = Math.sqrt(averageValues(errors.map((error) => error ** 2)));
    const agreementCount = actuals.filter((actual) => actual === 0 ? predicted === 0 : Math.abs(predicted - actual) / Math.abs(actual) <= 0.1).length;
    const sorted = simulationComparisonData.results.map((result) => result[metric]).sort((a, b) => a - b);
    const lower = quantile(sorted, 0.025);
    const upper = quantile(sorted, 0.975);
    const covered = actualMean >= lower && actualMean <= upper ? '포함' : '범위 밖';
    return `<tr><th scope="row">${label}</th><td>${actuals.length}</td><td>${predicted.toFixed(2)}</td><td>${actualMean.toFixed(2)}</td><td>${mae.toFixed(2)}</td><td>${rmse.toFixed(2)}</td><td>${(agreementCount / actuals.length * 100).toFixed(1)}%</td><td>${covered}</td></tr>`;
  }).join('');
  simulationValidationResults.innerHTML = `<div class="prediction-table-wrap"><table class="prediction-table"><thead><tr><th>항목</th><th>검증 반복 수</th><th>재표집 예측 평균</th><th>독립 자료 평균</th><th>MAE</th><th>RMSE</th><th>10% 이내 일치율</th><th>95% 구간</th></tr></thead><tbody>${rows}</tbody></table></div><p class="prediction-method-note">MAE·RMSE는 검증 반복값 각각과 재표집 예측 평균 사이의 오차입니다. 95% 구간은 원본 자료에서 만든 재표집 분포이며, 검증 평균이 구간에 들어오는지 표시합니다. 일치율은 검증 반복값 중 예측 평균과 상대 오차 10% 이내인 비율로, 확률적 정확도를 뜻하지 않습니다.</p>`;
}

function makeSimulationModel(category, day) {
  const model = simulationGroups[categoryKey(category)] || { length: [], leaves: [], buds: [] };
  const makeMetricModel = (metric) => {
    const exactValues = model[metric][day] || [];
    if (!exactValues.length) return null;
    return {
      values: exactValues,
      sourceValues: exactValues,
      sourceScope: 'selected-day'
    };
  };
  const result = { length: makeMetricModel('length'), leaves: makeMetricModel('leaves'), buds: makeMetricModel('buds') };
  if (!result.length || !result.leaves || !result.buds) return null;
  return result;
}

function renderSimulationComparison(metric) {
  if (!simulationComparisonData) return;
  const note = document.querySelector('#simulation-comparison-note');
  const summary = document.querySelector('#simulation-comparison-summary');
  const chart = document.querySelector('#simulation-comparison-chart');
  const values = document.querySelector('#simulation-comparison-values');
  if (!note || !summary || !chart || !values) return;

  const labels = { length: '생장 길이', leaves: '잎 수', buds: '꽃봉오리 수' };
  const digits = 2;
  const format = (value) => Number(value).toFixed(digits);
  const source = simulationComparisonData.model[metric].sourceValues;
  const bootstrapMeans = simulationComparisonData.results.map((result) => result[metric]);
  const sourceMean = averageValues(source);
  const bootstrapMean = averageValues(bootstrapMeans);
  const difference = bootstrapMean - sourceMean;
  const withinFiveCount = countWithinPercent(bootstrapMeans, sourceMean, 0.05);
  const withinFiveSummary = withinFiveCount === null ? '계산 불가 (원본 평균 0)' : `${withinFiveCount}개 / ${bootstrapMeans.length}회`;
  const variationNote = new Set(source).size < 2 ? ' 원본값에 차이가 없어 재표집 평균도 모두 같습니다.' : '';
  const intervalText = source.length < 2
    ? `산출 불가 (원본 측정 ${source.length}개)`
    : `${format(getPercentile(bootstrapMeans, 0.025))}–${format(getPercentile(bootstrapMeans, 0.975))}`;
  note.textContent = `원본 ${source.length}개에서 매회 같은 개수만큼 복원 추출해 ${labels[metric]} 평균을 계산한 뒤, 이 과정을 ${bootstrapMeans.length}회 반복했습니다.${variationNote} 원본 측정값을 하나씩 제외한 비교 결과는 아래 교차검증 표에서 확인할 수 있습니다.`;
  summary.innerHTML = `<div><span>원본 평균</span><strong>${format(sourceMean)}</strong></div><div><span>재표집 평균의 평균</span><strong>${format(bootstrapMean)}</strong></div><div><span>평균 차이</span><strong>${difference > 0 ? '+' : ''}${format(difference)}</strong></div><div><span>95% 부트스트랩 구간</span><strong>${intervalText}</strong></div><div><span>원본 평균 기준 ±5% 모의 평균</span><strong>${withinFiveSummary}</strong></div><div><span>원본 측정값 교차검증</span><strong>아래 표 참고</strong></div><div><span>실측값 · 재표집 횟수</span><strong>${source.length}개 · ${bootstrapMeans.length}회</strong></div>`;
  chart.innerHTML = makeSimulationComparisonChart(source, bootstrapMeans, format, labels[metric], '부트스트랩 평균');
  const shownSource = source.slice(0, 100);
  const shownPredicted = bootstrapMeans.slice(0, 100);
  const sourceMore = source.length > shownSource.length ? `<p class="simulation-values-more">원본 값 ${source.length - shownSource.length}개는 그래프에 표시했습니다.</p>` : '';
  const predictedMore = bootstrapMeans.length > shownPredicted.length ? `<p class="simulation-values-more">부트스트랩 평균 ${bootstrapMeans.length - shownPredicted.length}개는 그래프에 표시했습니다.</p>` : '';
  const validationDetails = '';
  values.innerHTML = `<section><h3>원본 측정값 <span>${source.length}개</span></h3><div class="simulation-comparison-chips">${shownSource.map((value, index) => `<span>${index + 1}. ${format(value)}</span>`).join('')}</div>${sourceMore}</section><section><h3>부트스트랩 평균 <span>${bootstrapMeans.length}회</span></h3><div class="simulation-comparison-chips">${shownPredicted.map((value, index) => `<span>${index + 1}회. ${format(value)}</span>`).join('')}</div>${predictedMore}</section>${validationDetails}`;
}

function getPercentile(values, proportion) {
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * proportion;
  const lowerIndex = Math.floor(position);
  const upperIndex = Math.ceil(position);
  if (lowerIndex === upperIndex) return sorted[lowerIndex];
  const fraction = position - lowerIndex;
  return sorted[lowerIndex] + (sorted[upperIndex] - sorted[lowerIndex]) * fraction;
}

function makeSimulationComparisonChart(source, predicted, format, metricLabel, simulatedLabel = '재표집한 모의값') {
  const allValues = [...source, ...predicted];
  const rawMin = allValues.reduce((min, value) => Math.min(min, value), Infinity);
  const rawMax = allValues.reduce((max, value) => Math.max(max, value), -Infinity);
  const padding = (rawMax - rawMin || Math.max(Math.abs(rawMin) * 0.1, 1)) * 0.12;
  const min = rawMin - padding;
  const max = rawMax + padding;
  const width = 440, height = 250, left = 54, right = 16, top = 16, bottom = 48;
  const plotHeight = height - top - bottom;
  const y = (value) => top + ((max - value) / (max - min)) * plotHeight;
  const groups = [
    { name: '원본 측정값', values: source, x: 150, color: '#7357e8' },
    { name: simulatedLabel, values: predicted, x: 320, color: '#e28a4b' }
  ];
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(metricLabel)} 원본 측정값과 ${escHtml(simulatedLabel)} 비교 그래프">`;
  for (let index = 0; index <= 4; index += 1) {
    const value = min + ((max - min) * index) / 4;
    const lineY = y(value);
    svg += `<line x1="${left}" y1="${lineY}" x2="${width - right}" y2="${lineY}" stroke="#e7e4f0"/><text x="${left - 8}" y="${lineY + 4}" text-anchor="end" font-size="10" fill="#88879a">${format(value)}</text>`;
  }
  groups.forEach((group) => {
    const mean = averageValues(group.values);
    svg += group.values.map((value, index) => {
      const jitter = ((index * 37) % 25 - 12) * 2.1;
      return `<circle cx="${group.x + jitter}" cy="${y(value)}" r="4" fill="${group.color}" fill-opacity=".62"><title>${group.name} ${index + 1}: ${format(value)}</title></circle>`;
    }).join('');
    svg += `<line x1="${group.x - 43}" y1="${y(mean)}" x2="${group.x + 43}" y2="${y(mean)}" stroke="${group.color}" stroke-width="3"/><text x="${group.x}" y="${height - 23}" text-anchor="middle" font-size="12" fill="#4b465e">${group.name}</text><text x="${group.x}" y="${height - 7}" text-anchor="middle" font-size="10" fill="#88879a">평균 ${format(mean)}</text>`;
  });
  return svg + '</svg>';
}

function renderVisualSimulation(day = visualCurrentDay) {
  if (simulationMode === 'generic') {
    renderGenericVisualSimulation(day);
    return;
  }
  visualCurrentDay = day;
  const models = visualCategories.map(([key]) => visualModelAtDay(key, day));
  const lengths = models.filter(Boolean).map((model) => model.length);
  const maxLength = Math.max(...lengths, 1);
  visualDayLabel.textContent = `${day.toFixed(1)}일차 · 측정일 사이 값은 선형 보간 기반 모의 평균 · 식물은 수치 기반 그림 · 1초에 2시간씩 진행`;
  plantGrid.innerHTML = visualCategories.map(([key, label], index) => {
    const model = models[index];
    if (!model) return `<article class="plant-card no-data"><h3>${escHtml(label)}</h3><p>이 처리군의 데이터가 없습니다.</p></article>`;
    const length = model.length;
    const plant = makeBotanicalPlantSvg(model, maxLength, index);
    return `<article class="plant-card"><h3>${escHtml(label)}</h3><div class="plant-scene">${plant}</div><div class="plant-stats"><span>길이 ${length.toFixed(1)}</span><span>잎 평균 ${model.leaves.toFixed(1)}</span><span>꽃봉오리 평균 ${model.buds.toFixed(1)}</span></div></article>`;
  }).join('');
}

function makeBotanicalPlantSvg(model, maxLength, variant) {
  const baseY = 184;
  const stemHeight = Math.max(38, Math.min(142, (model.length / maxLength) * 142));
  const topY = baseY - stemHeight;
  const stemSway = [-3, 2, -1, 3, 0, -2, 1][variant % 7];
  const stemXAt = (y) => 110 + stemSway * Math.sin(((baseY - y) / stemHeight) * Math.PI * 0.72);
  const leafCount = Math.max(0, Math.min(18, Math.round(model.leaves)));
  const budCount = Math.max(0, Math.min(8, Math.round(model.buds)));
  const flowerCount = Math.max(0, Math.min(6, Math.round(model.flowers || 0)));
  const podCount = Math.max(0, Math.min(6, Math.round(model.pods || 0)));
  const leafColors = ['#4f9b58', '#5aa960', '#438c4f', '#65ae5d'];
  const leaves = Array.from({ length: leafCount }, (_, index) => {
    const y = baseY - 11 - ((index + 1) / (leafCount + 1)) * Math.max(20, stemHeight - 23);
    const x = stemXAt(y);
    const side = index % 2 === 0 ? 1 : -1;
    const scale = 0.78 + (index % 3) * 0.1;
    const outline = side > 0
      ? 'M0 0 C8 -6 21 -13 31 -29 C19 -31 6 -23 0 0 Z'
      : 'M0 0 C-8 -6 -21 -13 -31 -29 C-19 -31 -6 -23 0 0 Z';
    const midrib = side > 0 ? 'M1 -1 Q16 -14 30 -28' : 'M-1 -1 Q-16 -14 -30 -28';
    const veins = side > 0
      ? ['M7 -7 L7 -15', 'M13 -12 L13 -21', 'M20 -18 L20 -25']
      : ['M-7 -7 L-7 -15', 'M-13 -12 L-13 -21', 'M-20 -18 L-20 -25'];
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale})"><path d="${outline}" fill="${leafColors[index % leafColors.length]}" stroke="#397a45" stroke-width="1.1" stroke-linejoin="round"/><path d="${midrib}" fill="none" stroke="#b5d889" stroke-width="1.1" stroke-linecap="round"/>${veins.map((vein) => `<path d="${vein}" fill="none" stroke="#a5cc7c" stroke-width=".7" stroke-linecap="round"/>`).join('')}</g>`;
  }).join('');
  const buds = Array.from({ length: budCount }, (_, index) => {
    const side = index === 0 ? 0 : index % 2 ? 1 : -1;
    const anchorY = Math.min(baseY - 18, topY + 8 + Math.floor(index / 2) * 15);
    const anchorX = stemXAt(anchorY);
    const tipX = anchorX + side * (side === 0 ? 0 : 18);
    const tipY = anchorY - (side === 0 ? 18 : 22);
    const branch = side === 0 ? '' : `<path d="M${anchorX.toFixed(1)} ${anchorY.toFixed(1)} Q${(anchorX + side * 7).toFixed(1)} ${(anchorY - 11).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}" fill="none" stroke="#43894d" stroke-width="2" stroke-linecap="round"/>`;
    return `${branch}<g transform="translate(${tipX.toFixed(1)} ${tipY.toFixed(1)})"><path d="M0 7 C-8 3 -8 -9 0 -17 C8 -9 8 3 0 7Z" fill="#df8da4" stroke="#b85e78" stroke-width="1"/><path d="M0 8 C-6 4 -7 1 -8 -3 M0 8 C6 4 7 1 8 -3 M0 8 L0 1" fill="none" stroke="#4e8c4d" stroke-width="2" stroke-linecap="round"/></g>`;
  }).join('');
  const flowers = Array.from({ length: flowerCount }, (_, index) => {
    const side = index % 2 === 0 ? 1 : -1;
    const anchorY = Math.min(baseY - 35, topY + 24 + Math.floor(index / 2) * 22);
    const anchorX = stemXAt(anchorY);
    const x = anchorX + side * (index === 0 ? 0 : 20);
    const y = anchorY - (index === 0 ? 17 : 12);
    return `<path d="M${anchorX.toFixed(1)} ${anchorY.toFixed(1)} Q${(x - side * 5).toFixed(1)} ${(y + 10).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="#43894d" stroke-width="1.8"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><ellipse cx="0" cy="-5" rx="3.2" ry="5" fill="#fff6c5" stroke="#d7a94c" stroke-width=".7"/><ellipse cx="4.8" cy="-1.5" rx="3.2" ry="5" transform="rotate(72 4.8 -1.5)" fill="#fff6c5" stroke="#d7a94c" stroke-width=".7"/><ellipse cx="3" cy="4" rx="3.2" ry="5" transform="rotate(144 3 4)" fill="#fff6c5" stroke="#d7a94c" stroke-width=".7"/><ellipse cx="-3" cy="4" rx="3.2" ry="5" transform="rotate(216 -3 4)" fill="#fff6c5" stroke="#d7a94c" stroke-width=".7"/><ellipse cx="-4.8" cy="-1.5" rx="3.2" ry="5" transform="rotate(288 -4.8 -1.5)" fill="#fff6c5" stroke="#d7a94c" stroke-width=".7"/><circle r="2.2" fill="#e9b64b"/></g>`;
  }).join('');
  const pods = Array.from({ length: podCount }, (_, index) => {
    const side = index % 2 === 0 ? 1 : -1;
    const anchorY = Math.min(baseY - 30, topY + 42 + Math.floor(index / 2) * 25);
    const anchorX = stemXAt(anchorY);
    const x = anchorX + side * 18;
    const y = anchorY + 4;
    return `<path d="M${anchorX.toFixed(1)} ${anchorY.toFixed(1)} Q${(anchorX + side * 8).toFixed(1)} ${(anchorY + 2).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="#43894d" stroke-width="1.8"/><path d="M${(x - 2).toFixed(1)} ${(y - 11).toFixed(1)} C${(x + side * 8).toFixed(1)} ${(y - 11).toFixed(1)} ${(x + side * 10).toFixed(1)} ${(y + 5).toFixed(1)} ${x.toFixed(1)} ${(y + 12).toFixed(1)} C${(x - side * 7).toFixed(1)} ${(y + 7).toFixed(1)} ${(x - side * 8).toFixed(1)} ${(y - 4).toFixed(1)} ${(x - 2).toFixed(1)} ${(y - 11).toFixed(1)}Z" fill="#8fba55" stroke="#4e853e" stroke-width="1.1"/><path d="M${(x - 3).toFixed(1)} ${y.toFixed(1)} Q${x.toFixed(1)} ${(y + 1).toFixed(1)} ${(x + 3).toFixed(1)} ${(y + 1).toFixed(1)}" fill="none" stroke="#d4e69b" stroke-width="1"/>`;
  }).join('');
  const stemPath = `M110 ${baseY} C${(110 - stemSway * 0.4).toFixed(1)} ${(baseY - stemHeight * 0.32).toFixed(1)} ${(110 + stemSway).toFixed(1)} ${(baseY - stemHeight * 0.72).toFixed(1)} ${(110 + stemSway * 0.55).toFixed(1)} ${topY.toFixed(1)}`;

  return `<svg class="plant-illustration" viewBox="0 0 220 230" role="img" aria-label="생장 길이 ${model.length.toFixed(1)}, 잎 ${model.leaves.toFixed(1)}개, 꽃봉오리 ${model.buds.toFixed(1)}개, 꽃 ${model.flowers || 0}개, 꼬투리 ${model.pods || 0}개의 식물 그림"><defs><linearGradient id="plant-sky-${variant}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#eaf4e5"/><stop offset="1" stop-color="#f7f3df"/></linearGradient><linearGradient id="plant-pot-${variant}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#d98a61"/><stop offset="1" stop-color="#a9533b"/></linearGradient><linearGradient id="plant-stem-${variant}" x1="0" x2="1"><stop offset="0" stop-color="#397b43"/><stop offset=".5" stop-color="#76b863"/><stop offset="1" stop-color="#3f8248"/></linearGradient></defs><rect width="220" height="230" rx="12" fill="url(#plant-sky-${variant})"/><circle cx="177" cy="35" r="15" fill="#f6dfa0" opacity=".56"/><path d="M0 176 Q52 168 100 177 T220 174 V230 H0Z" fill="#d9dec0"/><ellipse cx="110" cy="218" rx="45" ry="6" fill="#9a8b70" opacity=".22"/><path d="M73 183 H147 L137 222 Q110 230 83 222Z" fill="url(#plant-pot-${variant})"/><path d="M73 183 Q110 176 147 183 L145 191 Q110 197 75 191Z" fill="#914d37"/><ellipse cx="110" cy="184" rx="36" ry="6" fill="#4d392a"/><path d="${stemPath}" fill="none" stroke="#2f6e3a" stroke-width="5.2" stroke-linecap="round"/><path d="${stemPath}" fill="none" stroke="url(#plant-stem-${variant})" stroke-width="3.2" stroke-linecap="round"/>${leaves}${pods}${buds}${flowers}</svg>`;
}

function startVisualAnimation() {
  if (!simulationGroups || visualCurrentDay >= visualEndDay) {
    visualCurrentDay = visualStartDay;
  }
  if (visualAnimationFrame) return;
  visualLastTimestamp = performance.now();
  visualAnimationFrame = requestAnimationFrame(animateVisualSimulation);
}

function animateVisualSimulation(timestamp) {
  const elapsed = timestamp - visualLastTimestamp;
  visualLastTimestamp = timestamp;
  visualCurrentDay += elapsed / 1000 / 12;
  if (visualCurrentDay >= visualEndDay) {
    visualCurrentDay = visualEndDay;
    renderVisualSimulation();
    visualAnimationFrame = null;
    return;
  }
  renderVisualSimulation();
  visualAnimationFrame = requestAnimationFrame(animateVisualSimulation);
}

function pauseVisualAnimation() {
  if (visualAnimationFrame) cancelAnimationFrame(visualAnimationFrame);
  visualAnimationFrame = null;
}

function stopVisualAnimation() {
  pauseVisualAnimation();
  visualCurrentDay = visualStartDay;
  if (!visualSimulation.hidden) renderVisualSimulation();
}

function getVisualEndDay() {
  if (simulationMode === 'generic') return Math.max(...genericSimulationDayPositions.values(), visualStartDay);
  const days = Object.values(simulationGroups).flatMap((group) => Object.values(group.length).flatMap(() => Object.keys(group.length).map(parseDayValue)));
  return Math.max(...days, visualStartDay);
}

function getSelectedSimulationDayPosition() {
  return simulationMode === 'generic'
    ? (genericSimulationDayPositions.get(simulationDay.value) ?? 0)
    : parseDayValue(simulationDay.value);
}

function renderGenericVisualSimulation(day) {
  visualCurrentDay = day;
  const categories = [...genericSimulationGroups.keys()];
  const models = categories.map((category) => simulateGenericVisualMean(category, day));
  const valid = models.filter(Number.isFinite);
  const min = valid.length ? Math.min(...valid) : 0;
  const max = valid.length ? Math.max(...valid) : 1;
  const range = max - min || 1;
  const dayLabel = genericSimulationDays.reduce((nearest, label) => {
    const position = genericSimulationDayPositions.get(label);
    return nearest === null || Math.abs(position - day) < Math.abs(genericSimulationDayPositions.get(nearest) - day) ? label : nearest;
  }, null) || '전체 기간';
  visualDayLabel.textContent = `${dayLabel} · ${genericSimulationMetricLabel} · 측정일 사이 값은 보간한 모의 평균 · 1초에 2시간씩 진행`;
  plantGrid.innerHTML = categories.map((category, index) => {
    const value = models[index];
    if (!Number.isFinite(value)) return `<article class="plant-card no-data"><h3>${escHtml(category)}</h3><p>이 조건의 숫자 결과가 없습니다.</p></article>`;
    const fill = Math.max(3, Math.min(100, ((value - min) / range) * 100));
    return `<article class="plant-card generic-visual-card"><h3>${escHtml(category)}</h3><p class="generic-visual-value">${value.toFixed(2)}</p><div class="generic-value-track"><span style="width:${fill}%"></span></div><div class="plant-stats"><span>${escHtml(genericSimulationMetricLabel)}</span><span>300회 평균</span></div></article>`;
  }).join('');
}

function simulateGenericVisualMean(category, day) {
  const categoryDays = genericSimulationGroups.get(category);
  if (!categoryDays) return NaN;
  const points = [...categoryDays.entries()]
    .map(([label, values]) => ({ label, position: genericSimulationDayPositions.get(label), values, mean: averageValues(values) }))
    .filter((point) => Number.isFinite(point.position) && point.values.length)
    .sort((a, b) => a.position - b.position);
  if (!points.length) return NaN;
  let expected = points[0].mean;
  if (day >= points[points.length - 1].position) expected = points[points.length - 1].mean;
  else if (day > points[0].position) {
    for (let index = 1; index < points.length; index += 1) {
      if (day <= points[index].position) {
        const before = points[index - 1], after = points[index];
        const ratio = (day - before.position) / (after.position - before.position || 1);
        expected = before.mean + (after.mean - before.mean) * ratio;
        break;
      }
    }
  }
  const nearest = points.reduce((best, point) => Math.abs(point.position - day) < Math.abs(best.position - day) ? point : best);
  const allValues = points.flatMap((point) => point.values);
  const overallMean = averageValues(allValues);
  const spread = Math.sqrt(allValues.reduce((sum, value) => sum + (value - overallMean) ** 2, 0) / allValues.length);
  const noise = spread || Math.max(Math.abs(overallMean) * 0.03, 0.01);
  let total = 0;
  for (let index = 0; index < 300; index += 1) {
    const sample = nearest.values[Math.floor(Math.random() * nearest.values.length)];
    total += expected + (sample - nearest.mean) + (Math.random() - 0.5) * 2 * noise;
  }
  return total / 300;
}

function visualModelAtDay(category, day) {
  const group = simulationGroups[categoryKey(category)];
  if (!group) return null;
  const getValue = (metric) => simulateVisualMean(group[metric], day, 300, metric !== 'length');
  const model = { length: getValue('length'), leaves: getValue('leaves'), buds: getValue('buds') };
  return Object.values(model).every((value) => Number.isFinite(value)) ? model : null;
}

function simulateVisualMean(dayGroups, day, simulationCount, integerMetric) {
  const points = Object.entries(dayGroups)
    .map(([label, values]) => ({ day: parseDayValue(label), values }))
    .filter((point) => point.values.length && Number.isFinite(point.day))
    .sort((a, b) => a.day - b.day);
  if (!points.length) return NaN;

  const expected = interpolateMetric(dayGroups, day);
  const nearestPoint = points.reduce((nearest, point) =>
    Math.abs(point.day - day) < Math.abs(nearest.day - day) ? point : nearest
  );
  const sourceMean = averageValues(nearestPoint.values);
  const allValues = points.flatMap((point) => point.values);
  const overallMean = averageValues(allValues);
  const spread = Math.sqrt(allValues.reduce((sum, value) => sum + (value - overallMean) ** 2, 0) / allValues.length);
  const noise = spread || Math.max(Math.abs(overallMean) * 0.03, 0.01);
  let total = 0;
  for (let index = 0; index < simulationCount; index += 1) {
    const sourceValue = nearestPoint.values[Math.floor(Math.random() * nearestPoint.values.length)];
    let value = expected + (sourceValue - sourceMean) + (Math.random() - 0.5) * 2 * noise;
    if (integerMetric) value = Math.max(0, Math.round(value));
    total += value;
  }
  return total / simulationCount;
}

function interpolateMetric(dayGroups, day) {
  const points = Object.entries(dayGroups).map(([label, values]) => ({ day: parseDayValue(label), value: averageValues(values) })).sort((a, b) => a.day - b.day);
  if (!points.length) return NaN;
  if (day <= points[0].day) return points[0].value;
  if (day >= points[points.length - 1].day) return points[points.length - 1].value;
  for (let index = 1; index < points.length; index += 1) {
    if (day <= points[index].day) {
      const before = points[index - 1], after = points[index];
      const ratio = (day - before.day) / (after.day - before.day);
      return before.value + (after.value - before.value) * ratio;
    }
  }
  return points[points.length - 1].value;
}

function parseDayValue(value) {
  const text = String(value ?? '');
  const match = text.match(/(\d+(?:\.\d+)?)\s*일차/);
  return match ? Number(match[1]) : Number(text) || 0;
}

function averageValues(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}

function countWithinPercent(values, reference, tolerance) {
  if (!Number.isFinite(reference) || reference === 0) return null;
  const limit = Math.abs(reference) * tolerance;
  return values.filter((value) => Math.abs(value - reference) <= limit).length;
}

function normalizeCategory(value) {
  return String(value ?? '').replace(/\s+/g, '').toLowerCase();
}

function categoryKey(value) {
  const category = normalizeCategory(value).replace(/[()\-+]/g, '');
  if (category.includes('증류수')) return '증류수 대조군';
  if (category.includes('자연드림')) return '자연드림 생수';
  if (category.includes('결핍') || category.includes('저농도')) return '마그네슘 결핍 저농도';
  if (category.includes('저') && category.includes('중간')) return '저-중간농도';
  if (category.includes('최적')) return '최적농도';
  if (category.includes('과다')) return '과다농도';
  if (category.includes('고농')) return '고농도';
  return '';
}

function findOilPredictionDataSheet(workbook) {
  return workbook.SheetNames.findIndex((name) => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[name], { header: 1, defval: '' });
    return Boolean(normalizeOilAbsorptionTable(rows)) || (rows.length > 1 && rows[0]?.length > 1);
  });
}

async function handleOilPredictionFiles(files) {
  const selectedFiles = Array.from(files || []);
  if (!selectedFiles.length) return;
  oilPredictionCurrentPrediction = null;
  oilPredictionValidationMeasurements = null;
  oilPredictionWorkbooks = [];
  oilPredictionWorkbook = null;
  oilPredictionRows = [];
  oilPredictionRowSets = [];
  oilPredictionValidationPanel.hidden = true;
  oilPredictionChartPanel.hidden = true;
  oilPredictionSettings.hidden = true;
  oilPredictionResult.innerHTML = '<p>엑셀 자료를 읽고 있습니다…</p>';
  oilPredictionFileStatus.classList.remove('is-error');
  const invalidFile = selectedFiles.find((file) => !/\.(xlsx|xls)$/i.test(file.name));
  if (invalidFile) {
    oilPredictionFileStatus.textContent = '엑셀 파일(.xlsx, .xls)만 올릴 수 있습니다.';
    oilPredictionFileStatus.classList.add('is-error');
    oilPredictionResult.innerHTML = '<p class="graph-error">엑셀 형식이 아닌 파일입니다.</p>';
    return;
  }
  try {
    oilPredictionWorkbooks = await Promise.all(selectedFiles.map(async (file) => {
      const workbook = readExcelWorkbook(await file.arrayBuffer());
      const defaultSheetIndex = findOilPredictionDataSheet(workbook);
      if (defaultSheetIndex < 0) throw new Error(`${file.name}: 기름 흡착 실험 표를 찾지 못했습니다.`);
      return { name: file.name, workbook, defaultSheetIndex };
    }));
    oilPredictionWorkbook = oilPredictionWorkbooks[0].workbook;
    oilPredictionSheet.innerHTML = oilPredictionWorkbook.SheetNames.map((name, index) => `<option value="${index}">${escHtml(name)}</option>`).join('');
    const firstDataSheet = oilPredictionWorkbooks[0].defaultSheetIndex;
    oilPredictionSheet.value = String(firstDataSheet);
    loadOilPredictionSheet(firstDataSheet);
    oilPredictionFileStatus.classList.remove('is-error');
  } catch (error) {
    oilPredictionWorkbooks = [];
    oilPredictionWorkbook = null;
    oilPredictionRows = [];
    oilPredictionRowSets = [];
    oilPredictionSettings.hidden = true;
    oilPredictionValidationPanel.hidden = true;
    oilPredictionChartPanel.hidden = true;
    oilPredictionFileStatus.textContent = error.message || '파일을 읽지 못했습니다.';
    oilPredictionFileStatus.classList.add('is-error');
    oilPredictionResult.innerHTML = `<p class="graph-error">${escHtml(error.message)}</p>`;
  }
}

function loadOilPredictionSheet(sheetIndex) {
  if (!oilPredictionWorkbook) return;
  oilPredictionCurrentPrediction = null;
  oilPredictionValidationMeasurements = null;
  oilPredictionValidationFile.value = '';
  oilPredictionValidationMaterial.disabled = true;
  oilPredictionValidationRun.disabled = true;
  oilPredictionValidationResults.replaceChildren();
  oilPredictionValidationPanel.hidden = false;
  oilPredictionChartPanel.hidden = true;
  oilPredictionValidationStatus.classList.remove('is-error');
  oilPredictionValidationStatus.textContent = '예측을 실행한 뒤 다른 실험 파일을 올려 비교하세요.';
  const requestedSheetName = oilPredictionWorkbook.SheetNames[sheetIndex];
  const loadedSources = oilPredictionWorkbooks.map((source) => {
    let sourceSheetIndex = source.workbook.SheetNames.indexOf(requestedSheetName);
    if (sourceSheetIndex < 0) sourceSheetIndex = source.workbook.SheetNames[sheetIndex] ? sheetIndex : source.defaultSheetIndex;
    const sheetName = source.workbook.SheetNames[sourceSheetIndex];
    const rows = XLSX.utils.sheet_to_json(source.workbook.Sheets[sheetName], { header: 1, defval: '' });
    const normalizedRows = normalizeOilAbsorptionTable(rows);
    if (normalizedRows) return { normalized: true, rows: normalizedRows };
    const headerIndex = rows.findIndex((row) => row.some((cell) => String(cell ?? '').trim() !== ''));
    if (headerIndex < 0 || rows.length <= headerIndex + 1) throw new Error(`${source.name}: 열 제목 아래에 측정값이 있는 표를 선택해 주세요.`);
    return { normalized: false, headers: rows[headerIndex].map((header, index) => String(header || `열 ${index + 1}`)), rows: rows.slice(headerIndex + 1).filter((row) => row.some((cell) => String(cell ?? '').trim() !== '')) };
  });
  if (new Set(loadedSources.map((source) => source.normalized)).size > 1) {
    throw new Error('반복 실험 파일의 표 형식이 서로 다릅니다. 같은 형식의 파일을 함께 선택해 주세요.');
  }
  oilPredictionRowSets = loadedSources.map((source) => source.normalized
    ? source.rows.map(([material, time, , value]) => [material, time, value])
    : source.rows);
  oilPredictionRows = oilPredictionRowSets[0] || [];
  if (loadedSources[0].normalized) {
    oilPredictionHeaders = ['흡착 물질 종류', '시간', '기름 흡착량(g)'];
  } else {
    oilPredictionHeaders = loadedSources[0].headers;
  }
  const optionMarkup = oilPredictionHeaders.map((header, index) => `<option value="${index}">${escHtml(header)}</option>`).join('');
  [oilPredictionMaterialColumn, oilPredictionTimeColumn, oilPredictionValueColumn].forEach((select) => { select.innerHTML = optionMarkup; });
  const findColumn = (patterns, fallback) => {
    const index = oilPredictionHeaders.findIndex((header) => patterns.some((pattern) => pattern.test(header)));
    return String(index >= 0 ? index : fallback);
  };
  oilPredictionMaterialColumn.value = findColumn([/흡착\s*물질|흡착제|흡착재|재료|물질|material|adsorbent|sorbent|sample/i], 0);
  oilPredictionTimeColumn.value = findColumn([/시간|기간|측정일|time|period|hour/i], oilPredictionHeaders.length > 1 ? 1 : 0);
  const valueColumn = oilPredictionHeaders.findIndex((header) => /기름|오일|oil/i.test(header) && /흡수|흡착|양|량|무게|값|amount|uptake|absorb|adsorb|weight/i.test(header));
  const numericColumn = oilPredictionHeaders.findIndex((_, column) => oilPredictionRows.some((row) => Number.isFinite(parseSimulationNumber(row[column]))));
  oilPredictionValueColumn.value = String(valueColumn >= 0 ? valueColumn : numericColumn >= 0 ? numericColumn : oilPredictionHeaders.length - 1);
  oilPredictionSettings.hidden = false;
  updateOilPredictionMaterials();
  oilPredictionResult.innerHTML = '<p>예측할 흡착 물질 종류와 시간을 선택한 뒤 계산하세요.</p>';
}

function getOilPredictionMeasurements() {
  const materialColumn = Number(oilPredictionMaterialColumn.value);
  const timeColumn = Number(oilPredictionTimeColumn.value);
  const valueColumn = Number(oilPredictionValueColumn.value);
  const measurements = [];
  const rowSets = oilPredictionRowSets.length ? oilPredictionRowSets : [oilPredictionRows];
  rowSets.forEach((rows) => {
    let currentMaterial = '';
    let currentTime = '';
    rows.forEach((row) => {
      const materialText = String(row[materialColumn] ?? '').trim();
      const timeText = String(row[timeColumn] ?? '').trim();
      if (materialText) currentMaterial = materialText;
      if (timeText) currentTime = timeText;
      const time = getOilPredictionTimeNumber(currentTime);
      const value = parseSimulationNumber(row[valueColumn]);
      if (currentMaterial && Number.isFinite(time) && Number.isFinite(value)) {
        measurements.push({ material: currentMaterial, time, value });
      }
    });
  });
  return measurements;
}

function getOilPredictionTimeNumber(value) {
  const match = String(value ?? '').replaceAll(',', '').match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : NaN;
}

function updateOilPredictionMaterials() {
  oilPredictionCurrentPrediction = null;
  oilPredictionChartPanel.hidden = true;
  oilPredictionValidationRun.disabled = true;
  oilPredictionValidationResults.replaceChildren();
  const measurements = getOilPredictionMeasurements();
  const materials = [...new Set(measurements.map((item) => item.material))];
  const previous = oilPredictionMaterial.value;
  oilPredictionMaterial.innerHTML = materials.map((material) => `<option value="${escHtml(material)}">${escHtml(material)}</option>`).join('');
  if (materials.includes(previous)) oilPredictionMaterial.value = previous;
  oilPredictionForm.querySelector('button[type="submit"]').disabled = materials.length === 0;
  if (!materials.length) {
    oilPredictionFileStatus.textContent = '선택한 열 조합에서 물질·시간·숫자 흡착량을 찾지 못했습니다. 변수 열을 다시 선택하세요.';
    oilPredictionFileStatus.classList.add('is-error');
  } else {
    oilPredictionFileStatus.classList.remove('is-error');
    const timeValues = measurements.map((item) => item.time);
    const minTime = Math.min(...timeValues);
    const maxTime = Math.max(...timeValues);
    oilPredictionTime.min = '0';
    oilPredictionTime.value = String(Math.max(minTime, Math.min(maxTime, 4)));
    oilPredictionFileStatus.textContent = `${materials.length}개 흡착 물질 종류, ${measurements.length}개 기름 흡착 측정값을 읽었습니다. 관측 시간 범위는 ${minTime}~${maxTime}시간입니다.`;
  }
  if (oilPredictionWorkbooks.length) oilPredictionFileStatus.textContent = `${oilPredictionWorkbooks.length}개 실험 파일 · ${oilPredictionFileStatus.textContent}`;
}

function runOilPrediction(event) {
  event.preventDefault();
  oilPredictionCurrentPrediction = null;
  oilPredictionValidationRun.disabled = true;
  oilPredictionValidationResults.replaceChildren();
  const targetTime = Number(oilPredictionTime.value);
  const material = oilPredictionMaterial.value;
  if (!Number.isFinite(targetTime) || targetTime < 0) {
    oilPredictionResult.innerHTML = '<p class="graph-error">예측 시간은 0 이상의 숫자로 입력해 주세요.</p>';
    return;
  }
  const rawPoints = getOilPredictionMeasurements().filter((item) => item.material === material);
  const byTime = new Map();
  rawPoints.forEach(({ time, value }) => {
    if (!byTime.has(time)) byTime.set(time, []);
    byTime.get(time).push(value);
  });
  const points = [...byTime.entries()].map(([time, values]) => ({ time, value: averageValues(values), n: values.length })).sort((a, b) => a.time - b.time);
  if (!points.length) {
    oilPredictionResult.innerHTML = '<p class="graph-error">선택한 물질의 시간별 기름 흡착량 측정값이 없습니다.</p>';
    return;
  }
  const exact = points.find((point) => Math.abs(point.time - targetTime) < 1e-9);
  const isBeforeRange = targetTime < points[0].time;
  const isAfterRange = targetTime > points.at(-1).time;
  let left;
  let right;
  let method;
  let estimate;
  if (exact) {
    estimate = exact.value;
    left = right = exact;
    method = '같은 시간의 원본 측정값';
  } else if (points.length === 1) {
    estimate = points[0].value;
    left = right = points[0];
    method = '측정 시점이 하나뿐이라 그 값을 기준으로 한 제한 추정';
  } else if (isBeforeRange) {
    estimate = points[0].value;
    left = right = points[0];
    method = '관측 범위 이전이므로 첫 측정값으로 제한';
  } else if (isAfterRange) {
    const saturationPoint = points.reduce((highest, point) => point.value > highest.value ? point : highest, points[0]);
    estimate = saturationPoint.value;
    left = right = saturationPoint;
    method = '관측된 최대 흡착량을 포화 상한으로 적용';
  } else {
    const pairIndex = points.findIndex((point, index) => index < points.length - 1 && targetTime > point.time && targetTime < points[index + 1].time);
    left = points[pairIndex];
    right = points[pairIndex + 1];
    const slope = (right.value - left.value) / (right.time - left.time);
    estimate = left.value + (targetTime - left.time) * slope;
    method = '앞뒤 측정값 사이의 직선 보간';
  }
  const unclampedEstimate = estimate;
  estimate = Math.max(0, estimate);
  const format = (value) => Number(value).toFixed(2);
  const equation = exact
    ? `예측 흡착량 = 해당 시간의 측정값 = ${format(exact.value)} g`
    : isAfterRange && points.length > 1
      ? `y(x) = 관측된 최대 흡착량 = ${format(estimate)} g (x > ${format(points.at(-1).time)}시간)`
      : isBeforeRange
        ? `y(x) = 첫 측정값 = ${format(estimate)} g (x ≤ ${format(points[0].time)}시간)`
        : left === right
          ? `예측 흡착량 = ${format(left.value)} g`
          : `y = ${format(left.value)} + (x − ${format(left.time)}) × (${format(right.value)} − ${format(left.value)}) ÷ (${format(right.time)} − ${format(left.time)})`;
  const rangeNote = exact
    ? '입력한 시간에 실제 측정값이 있어 그 값을 사용했습니다.'
    : points.length === 1
      ? '측정 시점이 하나뿐이라 시간에 따른 변화를 알 수 없습니다. 측정값을 그대로 유지해 제시합니다.'
      : isBeforeRange
        ? '입력 시간이 첫 관측보다 이릅니다. 자료만으로 초기 변화를 추정할 수 없어 첫 측정값으로 제한했습니다.'
        : isAfterRange
          ? '입력 시간이 마지막 관측 이후입니다. 관측된 최대값을 포화 상한으로 두어 그 이상 증가하지 않게 했습니다.'
          : '입력 시간이 측정 범위 안에 있어 인접한 두 시점 사이를 보간했습니다.';
  const clampNote = unclampedEstimate < 0 ? '<p class="oil-prediction-explanation">직선 계산값이 0g보다 작아 물리적으로 가능한 최소값인 0g으로 제한했습니다.</p>' : '';
  const measuredRows = points.map((point) => `<tr><td>${format(point.time)}</td><td>${format(point.value)}</td><td>${point.n}</td></tr>`).join('');
  const explanation = exact
    ? `입력한 시간의 측정값 ${format(exact.value)}g을 사용했습니다.${exact.n > 1 ? ` 같은 시점의 ${exact.n}개 값을 평균했습니다.` : ''}`
    : isAfterRange && points.length > 1
      ? `원본에서 가장 큰 값은 ${format(estimate)}g (${format(left.time)}시간 측정)입니다. 이 값을 포화 상한으로 두어 이후 시간에도 흡착량을 무한히 늘리지 않았습니다. 실제 포화용량은 더 긴 시간의 추가 실험으로 확인해야 합니다.`
      : isBeforeRange
        ? `첫 측정값 ${format(left.value)}g을 기준으로 제시했습니다. 첫 측정 이전의 변화 자료가 없어 더 이른 시간의 흡착량은 알 수 없습니다.`
        : left !== right
          ? `사용한 두 점: (${format(left.time)}시간, ${format(left.value)}g), (${format(right.time)}시간, ${format(right.value)}g). 시간당 변화량은 ${format((right.value - left.value) / (right.time - left.time))}g입니다. 그래서 ${format(targetTime)}시간에서 ${format(estimate)}g으로 계산됩니다.`
          : `관측 시점 ${format(left.time)}시간의 값 ${format(left.value)}g만 있어 시간에 따른 변화는 계산할 수 없습니다.`;
  oilPredictionResult.innerHTML = `<div class="oil-prediction-answer"><span>${escHtml(material)} · ${format(targetTime)}시간 예상</span><strong>${format(estimate)} g</strong></div><section class="oil-prediction-reason"><h2>왜 이 값이 나왔나요?</h2><p>선택한 물질의 시간별 기름 흡착량 자료 ${rawPoints.length}개를 사용했습니다. 계산 방식은 <strong>${method}</strong>입니다. ${rangeNote}</p><div class="oil-prediction-equation"><span>계산식</span><code>${equation}</code></div><p class="oil-prediction-explanation">${explanation}</p>${clampNote}<h3>선택한 물질의 원본 자료</h3><div class="prediction-table-wrap"><table class="prediction-table"><thead><tr><th>시간 (시간)</th><th>기름 흡착량 (g)</th><th>측정값 수</th></tr></thead><tbody>${measuredRows}</tbody></table></div></section>`;
  oilPredictionCurrentPrediction = { material, targetTime, estimate };
  oilPredictionChartPanel.hidden = false;
  renderOilPredictionChart();
  oilPredictionValidationRun.disabled = !oilPredictionValidationMeasurements;
  if (oilPredictionValidationMeasurements) renderOilPredictionValidation();
}

async function handleOilPredictionValidationFiles(files) {
  const selectedFiles = Array.from(files || []);
  if (!selectedFiles.length) return;
  oilPredictionValidationMeasurements = null;
  oilPredictionValidationMaterial.disabled = true;
  oilPredictionValidationRun.disabled = true;
  oilPredictionValidationResults.replaceChildren();
  renderOilPredictionChart();
  oilPredictionValidationStatus.classList.remove('is-error');
  const invalidFile = selectedFiles.find((file) => !/\.(xlsx|xls)$/i.test(file.name));
  if (invalidFile) {
    oilPredictionValidationStatus.textContent = '검증 자료는 엑셀 파일(.xlsx, .xls)로 선택해 주세요.';
    oilPredictionValidationStatus.classList.add('is-error');
    return;
  }
  oilPredictionValidationStatus.textContent = '독립 실험 자료를 읽고 있습니다…';
  try {
    const measurements = (await Promise.all(selectedFiles.map(async (file) => {
      const workbook = readExcelWorkbook(await file.arrayBuffer());
      return readOilPredictionWorkbookMeasurements(workbook);
    }))).flat();
    if (!measurements.length) throw new Error('흡착 물질 종류·시간·기름 흡착량 숫자를 읽지 못했습니다. 예측에 사용한 파일과 같은 표 형식을 확인해 주세요.');
    if (oilMeasurementSignature(measurements) === oilMeasurementSignature(getOilPredictionMeasurements())) {
      throw new Error('예측에 사용한 값과 같은 자료입니다. 별도로 수행한 실험 파일을 선택해 주세요.');
    }
    oilPredictionValidationMeasurements = measurements;
    const materials = [...new Set(measurements.map((item) => item.material))];
    oilPredictionValidationMaterial.innerHTML = materials.map((material) => `<option value="${escHtml(material)}">${escHtml(material)}</option>`).join('');
    const sourceMaterialKey = normalizeOilMaterial(oilPredictionMaterial.value);
    const matchingMaterial = materials.find((material) => normalizeOilMaterial(material) === sourceMaterialKey);
    if (matchingMaterial) oilPredictionValidationMaterial.value = matchingMaterial;
    oilPredictionValidationMaterial.disabled = materials.length === 0;
    oilPredictionValidationRun.disabled = !oilPredictionCurrentPrediction;
    oilPredictionValidationStatus.textContent = `${selectedFiles.length}개 독립 실험 파일에서 ${measurements.length}개 반복 측정값을 읽었습니다. 예측 자료에는 합치지 않았습니다. 물질과 예측 시간이 일치하는 측정값만 비교합니다.`;
    if (oilPredictionCurrentPrediction) renderOilPredictionValidation();
    else oilPredictionValidationResults.innerHTML = '<p class="prediction-method-note">비교할 예측값이 아직 없습니다. 기름 흡착 예측을 먼저 실행하세요.</p>';
  } catch (error) {
    oilPredictionValidationMeasurements = null;
    oilPredictionValidationStatus.textContent = error.message || '검증 파일을 읽지 못했습니다.';
    oilPredictionValidationStatus.classList.add('is-error');
    oilPredictionValidationResults.innerHTML = `<p class="graph-error">${escHtml(error.message || '검증 파일을 읽지 못했습니다.')}</p>`;
  }
}

function readOilPredictionWorkbookMeasurements(workbook) {
  const measurements = [];
  workbook.SheetNames.forEach((sheetName) => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1, defval: '' });
    const normalized = normalizeOilAbsorptionTable(rows);
    if (normalized) {
      normalized.forEach(([material, time, , value]) => {
        const parsedTime = getOilPredictionTimeNumber(time);
        const parsedValue = parseSimulationNumber(value);
        if (material && Number.isFinite(parsedTime) && Number.isFinite(parsedValue)) measurements.push({ material: String(material).trim(), time: parsedTime, value: parsedValue });
      });
      return;
    }
    const headerIndex = rows.findIndex((row) => row.some((cell) => String(cell ?? '').trim() !== ''));
    if (headerIndex < 0 || rows.length <= headerIndex + 1) return;
    const headers = rows[headerIndex].map((header) => String(header ?? '').trim());
    const materialColumn = headers.findIndex((header) => /흡착\s*물질|흡착제|흡착재|재료|물질|material|adsorbent|sorbent|sample/i.test(header));
    const timeColumn = headers.findIndex((header) => /시간|기간|측정일|time|period|hour/i.test(header));
    let valueColumn = headers.findIndex((header) => /기름|오일|oil/i.test(header) && /흡수|흡착|양|량|무게|값|amount|uptake|absorb|adsorb|weight/i.test(header));
    if (valueColumn < 0) valueColumn = headers.findIndex((header) => /흡수량|흡착량|측정값|결과값|result|value|amount|weight/i.test(header));
    if (valueColumn < 0) return;
    const metricColumn = headers.findIndex((header) => /측정\s*항목|항목|변수|metric|variable|item/i.test(header));
    const absorbPattern = /기름|오일|oil/i;
    const uptakePattern = /흡수|흡착|absorb|adsorb|uptake/i;
    const remainingPattern = /남은|잔량|잔여|잔류|잔존|remaining|residual/i;
    let currentMaterial = '';
    let currentTime = '';
    rows.slice(headerIndex + 1).forEach((row) => {
      if (materialColumn >= 0 && String(row[materialColumn] ?? '').trim()) currentMaterial = String(row[materialColumn]).trim();
      if (timeColumn >= 0 && String(row[timeColumn] ?? '').trim()) currentTime = String(row[timeColumn]).trim();
      if (metricColumn >= 0) {
        const metricLabel = String(row[metricColumn] ?? '').trim();
        if (metricLabel && (!uptakePattern.test(metricLabel) || remainingPattern.test(metricLabel) || !absorbPattern.test(metricLabel))) return;
      }
      const parsedTime = getOilPredictionTimeNumber(currentTime);
      const parsedValue = parseSimulationNumber(row[valueColumn]);
      if (currentMaterial && Number.isFinite(parsedTime) && Number.isFinite(parsedValue)) measurements.push({ material: currentMaterial, time: parsedTime, value: parsedValue });
    });
  });
  return measurements;
}

function normalizeOilMaterial(value) {
  return String(value ?? '').toLocaleLowerCase('ko-KR').replace(/[\s()（）_\-]/g, '');
}

function oilMeasurementSignature(measurements) {
  return JSON.stringify(measurements.map((item) => [normalizeOilMaterial(item.material), Number(item.time.toFixed(6)), Number(item.value.toFixed(6))])
    .sort((left, right) => JSON.stringify(left).localeCompare(JSON.stringify(right), 'ko-KR')));
}

function getOilPredictionSeries(material) {
  const valuesByTime = new Map();
  getOilPredictionMeasurements().filter((item) => item.material === material).forEach(({ time, value }) => {
    if (!valuesByTime.has(time)) valuesByTime.set(time, []);
    valuesByTime.get(time).push(value);
  });
  return [...valuesByTime.entries()]
    .map(([time, values]) => ({ time, value: averageValues(values), n: values.length }))
    .sort((left, right) => left.time - right.time);
}

function estimateOilCurveValue(points, targetTime) {
  if (!points.length) return NaN;
  const exact = points.find((point) => Math.abs(point.time - targetTime) < 1e-9);
  if (exact) return Math.max(0, exact.value);
  if (points.length === 1 || targetTime < points[0].time) return Math.max(0, points[0].value);
  if (targetTime > points.at(-1).time) return Math.max(0, Math.max(...points.map((point) => point.value)));
  const index = points.findIndex((point, pointIndex) => pointIndex < points.length - 1 && targetTime > point.time && targetTime < points[pointIndex + 1].time);
  const before = points[index];
  const after = points[index + 1];
  const ratio = (targetTime - before.time) / (after.time - before.time);
  return Math.max(0, before.value + (after.value - before.value) * ratio);
}

function renderOilPredictionChart() {
  const prediction = oilPredictionCurrentPrediction;
  if (!prediction) return;
  const xKey = oilPredictionChartXAxis.value;
  const yKey = oilPredictionChartYAxis.value;
  if (xKey === yKey) return;
  const labels = { material: '흡착 물질의 종류', time: '시간 (시간)', absorption: '기름 흡착량 (g)' };
  // The chart uses the public axis key "absorption"; parsed rows store that value as `value`.
  // Keep both names so axis selection and existing tooltips/tables read the same measurement.
  const sourcePoints = getOilPredictionMeasurements().map((item) => ({ ...item, absorption: item.value, type: 'source' }));
  const validationMaterial = oilPredictionValidationMaterial.value;
  const validationPoints = oilPredictionValidationMeasurements
    ? oilPredictionValidationMeasurements
      .filter((item) => normalizeOilMaterial(item.material) === normalizeOilMaterial(validationMaterial))
      .map((item) => ({ ...item, absorption: item.value, type: 'validation' }))
    : [];
  const predictionPoint = { material: prediction.material, time: prediction.targetTime, value: prediction.estimate, absorption: prediction.estimate, type: 'predicted' };
  const dataPoints = [...sourcePoints, ...validationPoints, predictionPoint];
  const modelPoints = [];
  if ([xKey, yKey].includes('time') && [xKey, yKey].includes('absorption')) {
    const selectedSeries = getOilPredictionSeries(prediction.material);
    const allTimes = [...selectedSeries.map((point) => point.time), ...validationPoints.map((point) => point.time), prediction.targetTime];
    const minTime = Math.min(...allTimes);
    const maxTime = Math.max(...allTimes);
    const span = maxTime - minTime || Math.max(Math.abs(minTime) * 0.1, 1);
    const start = Math.max(0, minTime - span * 0.05);
    const end = maxTime + span * 0.05 || 1;
    for (let index = 0; index <= 60; index += 1) {
      const time = start + (end - start) * index / 60;
      const value = estimateOilCurveValue(selectedSeries, time);
      modelPoints.push({ material: prediction.material, time, value, absorption: value, type: 'model' });
    }
  }
  const plotPoints = [...dataPoints, ...modelPoints];
  const usesBars = xKey === 'material' || yKey === 'material';
  const numericValues = (key) => plotPoints.map((point) => point[key]).filter((value) => key !== 'material' && Number.isFinite(value));
  const getNumericDomain = (key) => {
    const values = numericValues(key);
    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const padding = (rawMax - rawMin || Math.max(Math.abs(rawMin) * 0.1, 1)) * 0.06;
    return { min: usesBars ? 0 : Math.max(0, rawMin - padding), max: rawMax + padding || 1 };
  };
  const categoriesFor = (key) => key === 'material'
    ? [...new Set(dataPoints.map((point) => String(point[key] ?? '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ko-KR'))
    : [];
  const xCategories = categoriesFor(xKey);
  const yCategories = categoriesFor(yKey);
  const xDomain = xKey === 'material' ? null : getNumericDomain(xKey);
  const yDomain = yKey === 'material' ? null : getNumericDomain(yKey);
  const width = 760, height = 400, left = 98, right = 24, top = 25, bottom = 76;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const xPosition = (value) => xKey === 'material'
    ? left + ((xCategories.indexOf(String(value)) + 0.5) / Math.max(1, xCategories.length)) * plotWidth
    : left + ((value - xDomain.min) / (xDomain.max - xDomain.min || 1)) * plotWidth;
  const yPosition = (value) => yKey === 'material'
    ? top + ((yCategories.length - yCategories.indexOf(String(value)) - 0.5) / Math.max(1, yCategories.length)) * plotHeight
    : top + ((yDomain.max - value) / (yDomain.max - yDomain.min || 1)) * plotHeight;
  const formatNumber = (value, key) => Number(value).toFixed(key === 'time' ? 1 : 2);
  let svg = `<svg class="prediction-axis-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${labels[xKey]}와 ${labels[yKey]} 그래프">`;
  if (xKey === 'material') {
    xCategories.forEach((category) => {
      const px = xPosition(category);
      svg += `<line x1="${px}" y1="${top}" x2="${px}" y2="${height - bottom}" stroke="#eeeaf6" />`;
      svg += `<text x="${px}" y="${height - bottom + 22}" text-anchor="middle" fill="#77758d" font-size="11">${escHtml(category)}</text>`;
    });
  } else {
    for (let index = 0; index <= 4; index += 1) {
      const value = xDomain.min + (xDomain.max - xDomain.min) * index / 4;
      const px = xPosition(value);
      svg += `<line x1="${px}" y1="${height - bottom}" x2="${px}" y2="${height - bottom + 5}" stroke="#77758d" />`;
      svg += `<text x="${px}" y="${height - bottom + 22}" text-anchor="middle" fill="#77758d" font-size="11">${formatNumber(value, xKey)}</text>`;
    }
  }
  if (yKey === 'material') {
    yCategories.forEach((category) => {
      const py = yPosition(category);
      svg += `<line x1="${left}" y1="${py}" x2="${width - right}" y2="${py}" stroke="#eeeaf6" />`;
      svg += `<text x="${left - 10}" y="${py + 4}" text-anchor="end" fill="#77758d" font-size="11">${escHtml(category)}</text>`;
    });
  } else {
    for (let index = 0; index <= 4; index += 1) {
      const value = yDomain.min + (yDomain.max - yDomain.min) * index / 4;
      const py = yPosition(value);
      svg += `<line x1="${left}" y1="${py}" x2="${width - right}" y2="${py}" stroke="#e7e4f0" />`;
      svg += `<text x="${left - 10}" y="${py + 4}" text-anchor="end" fill="#77758d" font-size="11">${formatNumber(value, yKey)}</text>`;
    }
  }
  svg += `<line x1="${left}" y1="${top}" x2="${left}" y2="${height - bottom}" stroke="#77758d" /><line x1="${left}" y1="${height - bottom}" x2="${width - right}" y2="${height - bottom}" stroke="#77758d" />`;
  const thirdKey = ['material', 'time', 'absorption'].find((key) => key !== xKey && key !== yKey);
  const lineGroups = new Map();
  dataPoints.filter((point) => point.type !== 'predicted').forEach((point) => {
    const seriesKey = `${point.type}|${point[thirdKey]}`;
    if (!lineGroups.has(seriesKey)) lineGroups.set(seriesKey, { type: point.type, value: point[thirdKey], points: [] });
    lineGroups.get(seriesKey).points.push(point);
  });
  const lineColors = ['#7357e8', '#397bc1', '#319b7c', '#a15ab5', '#c08a2c', '#d45a6e'];
  const lineLegend = [];
  let sourceSeriesIndex = 0;
  let validationSeriesIndex = 0;
  if (usesBars) {
    const categories = xKey === 'material' ? xCategories : yCategories;
    const horizontal = yKey === 'material';
    const grouped = new Map(categories.map((category) => [category, []]));
    dataPoints.forEach((point) => grouped.get(point.material)?.push(point));
    grouped.forEach((points, category) => {
      if (!points.length) return;
      const band = (horizontal ? plotHeight : plotWidth) / Math.max(1, categories.length);
      const groupSize = band * 0.78;
      const slot = groupSize / points.length;
      points.forEach((point, index) => {
        const color = point.type === 'source' ? '#7357e8' : point.type === 'validation' ? '#ed8a42' : '#169b78';
        const title = `${point.type === 'source' ? '예측 자료' : point.type === 'validation' ? '독립 실험' : '예측값'} · ${labels.material}: ${point.material} · 시간: ${formatNumber(point.time, 'time')}시간 · 흡착량: ${formatNumber(point.value, 'absorption')}g`;
        if (horizontal) {
          const center = yPosition(category);
          const barHeight = Math.min(18, slot * 0.78);
          const barY = center - groupSize / 2 + slot * index + (slot - barHeight) / 2;
          const startX = xPosition(0), endX = xPosition(point[xKey]);
          svg += `<rect x="${Math.min(startX, endX)}" y="${barY}" width="${Math.max(1, Math.abs(endX - startX))}" height="${barHeight}" rx="3" fill="${color}"><title>${escHtml(title)}</title></rect>`;
        } else {
          const center = xPosition(category);
          const barWidth = Math.min(22, slot * 0.78);
          const barX = center - groupSize / 2 + slot * index + (slot - barWidth) / 2;
          const baseY = yPosition(0), valueY = yPosition(point[yKey]);
          svg += `<rect x="${barX}" y="${Math.min(baseY, valueY)}" width="${barWidth}" height="${Math.max(1, Math.abs(baseY - valueY))}" rx="3" fill="${color}"><title>${escHtml(title)}</title></rect>`;
        }
      });
    });
  } else {
    lineGroups.forEach((series) => {
      if (series.points.length < 2) return;
      series.points.sort((a, b) => {
        const aX = a[xKey];
        const bX = b[xKey];
        if (aX !== bX) return aX - bX;
        return a[yKey] - b[yKey];
      });
      const color = series.type === 'validation' ? ['#ed8a42', '#cf6657', '#d49a38', '#af6b9e'][validationSeriesIndex++ % 4] : lineColors[sourceSeriesIndex++ % lineColors.length];
      const path = series.points.map((point, index) => `${index ? 'L' : 'M'} ${xPosition(point[xKey])} ${yPosition(point[yKey])}`).join(' ');
      svg += `<path d="${path}" fill="none" stroke="${color}" stroke-width="${series.type === 'validation' ? 2.5 : 3}" ${series.type === 'validation' ? 'stroke-dasharray="7 4"' : ''} stroke-linecap="round" stroke-linejoin="round" />`;
      const seriesName = thirdKey === 'material' ? String(series.value) : `${formatNumber(series.value, thirdKey)}${thirdKey === 'time' ? '시간' : 'g'}`;
      lineLegend.push(`<span><i class="chart-legend-line" style="border-top-color:${color};${series.type === 'validation' ? 'border-top-style:dashed;' : ''}"></i>${escHtml(seriesName)} · ${series.type === 'validation' ? '독립 실험' : '예측 자료'}</span>`);
    });
  }
  if (modelPoints.length && !usesBars) {
    const curvePath = modelPoints.map((point, index) => `${index ? 'L' : 'M'} ${xPosition(point[xKey])} ${yPosition(point[yKey])}`).join(' ');
    svg += `<path d="${curvePath}" fill="none" stroke="#169b78" stroke-width="3.5" stroke-dasharray="8 4" stroke-linecap="round" stroke-linejoin="round" />`;
  }
  const colors = { source: '#7357e8', validation: '#ed8a42', predicted: '#169b78' };
  if (!usesBars) dataPoints.forEach((point) => {
    const px = xPosition(point[xKey]);
    const py = yPosition(point[yKey]);
    const title = `${point.type === 'source' ? '예측 자료' : point.type === 'validation' ? '독립 실험' : '예측값'} · ${labels.material}: ${point.material} · 시간: ${formatNumber(point.time, 'time')}시간 · 흡착량: ${formatNumber(point.value, 'absorption')}g`;
    if (point.type === 'predicted') {
      svg += `<path d="M ${px} ${py - 8} L ${px + 8} ${py} L ${px} ${py + 8} L ${px - 8} ${py} Z" fill="${colors.predicted}" stroke="white" stroke-width="2"><title>${escHtml(title)}</title></path>`;
    } else {
      svg += `<circle cx="${px}" cy="${py}" r="5" fill="${colors[point.type]}" stroke="white" stroke-width="1.5"><title>${escHtml(title)}</title></circle>`;
    }
  });
  svg += `<text x="${left + plotWidth / 2}" y="${height - 15}" text-anchor="middle" fill="#39364f" font-size="13" font-weight="700">${labels[xKey]}</text><text x="20" y="${top + plotHeight / 2}" transform="rotate(-90 20 ${top + plotHeight / 2})" text-anchor="middle" fill="#39364f" font-size="13" font-weight="700">${labels[yKey]}</text></svg>`;
  const hasIndependentPoints = validationPoints.length > 0;
  const hasCurve = modelPoints.length > 0;
  const legend = usesBars
    ? `<span><i class="chart-legend-dot source"></i>예측 자료</span>${hasIndependentPoints ? '<span><i class="chart-legend-dot validation"></i>독립 실험</span>' : ''}<span><i class="chart-legend-dot predicted"></i>예측값</span>`
    : `${lineLegend.join('')}${hasIndependentPoints ? '<span><i class="chart-legend-dot validation"></i>독립 실험 측정값</span>' : ''}${hasCurve ? '<span><i class="chart-legend-line" style="border-top-color:#169b78;border-top-style:dashed"></i>선택 물질 예측 곡선</span>' : ''}<span><i class="chart-legend-dot predicted"></i>선택 조건 예측값</span>`;
  oilPredictionChartNote.textContent = usesBars
    ? `x축은 ${labels[xKey]}, y축은 ${labels[yKey]}입니다. 축에 흡착 물질 종류를 선택하면 벤토나이트·부직포처럼 자료에 기록된 이름별 막대로 비교합니다. 마우스를 올리면 각 막대의 시간과 흡착량을 확인할 수 있습니다.`
    : `x축은 ${labels[xKey]}, y축은 ${labels[yKey]}입니다. 선은 같은 ${labels[thirdKey]} 조건의 측정값을 연결합니다. 마우스를 올리면 흡착 물질 종류·시간·흡착량을 확인할 수 있습니다.${hasCurve ? ' 초록색 점선은 선택한 흡착 물질 종류의 예측 곡선입니다.' : ''}`;
  const tableRows = dataPoints.slice(0, 200).map((point) => {
    const kind = point.type === 'source' ? '예측 자료' : point.type === 'validation' ? '독립 실험' : '예측값';
    const xValue = xKey === 'material' ? point.material : point[xKey];
    const yValue = yKey === 'material' ? point.material : point[yKey];
    return `<tr><td>${kind}</td><td>${escHtml(xValue)}</td><td>${escHtml(yValue)}</td><td>${escHtml(point.material)}</td><td>${formatNumber(point.time, 'time')}</td><td>${formatNumber(point.value, 'absorption')}</td></tr>`;
  }).join('');
  oilPredictionChartOutput.innerHTML = `${svg}<div class="prediction-chart-legend">${legend}</div><div class="prediction-chart-data-wrap"><table class="prediction-chart-data"><thead><tr><th>자료</th><th>x축 · ${labels[xKey]}</th><th>y축 · ${labels[yKey]}</th><th>흡착 물질의 종류</th><th>시간 (시간)</th><th>기름 흡착량 (g)</th></tr></thead><tbody>${tableRows}</tbody></table></div>`;
}

function makeOilValidationComparisonChart(predictedValue, actuals) {
  const width = Math.max(760, actuals.length * 72 + 100);
  const height = 330;
  const left = 76, right = 22, top = 28, bottom = 62;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxValue = Math.max(0, predictedValue, ...actuals.map((item) => item.value));
  const yMax = maxValue > 0 ? maxValue * 1.12 : 1;
  const yPosition = (value) => top + plotHeight - (Math.max(0, value) / yMax) * plotHeight;
  const baseline = yPosition(0);
  const groupWidth = plotWidth / Math.max(1, actuals.length);
  const barWidth = Math.min(26, groupWidth * 0.32);
  let svg = `<svg class="prediction-axis-svg oil-validation-svg" style="width:${width}px;max-width:none" viewBox="0 0 ${width} ${height}" role="img" aria-label="독립 실험 반복별 예측 기름 흡착량과 실제 측정값 비교 그래프">`;
  for (let index = 0; index <= 4; index += 1) {
    const value = yMax * index / 4;
    const y = yPosition(value);
    svg += `<line x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" stroke="#e7e4f0" />`;
    svg += `<text x="${left - 10}" y="${y + 4}" text-anchor="end" fill="#77758d" font-size="11">${value.toFixed(1)}</text>`;
  }
  actuals.forEach((item, index) => {
    const center = left + groupWidth * (index + 0.5);
    const actualX = center - barWidth - 2;
    const predictedX = center + 2;
    const actualY = yPosition(item.value);
    const predictedY = yPosition(predictedValue);
    const repeatLabel = `${index + 1}회`;
    svg += `<rect x="${actualX}" y="${actualY}" width="${barWidth}" height="${Math.max(1, baseline - actualY)}" rx="3" fill="#ed8a42"><title>${repeatLabel} 실제값: ${item.value.toFixed(2)} g</title></rect>`;
    svg += `<rect x="${predictedX}" y="${predictedY}" width="${barWidth}" height="${Math.max(1, baseline - predictedY)}" rx="3" fill="#169b78"><title>${repeatLabel} 예측값: ${predictedValue.toFixed(2)} g</title></rect>`;
    if (actuals.length <= 10) {
      svg += `<text x="${actualX + barWidth / 2}" y="${Math.max(top + 10, actualY - 5)}" text-anchor="middle" fill="#8b4c19" font-size="10">${item.value.toFixed(1)}</text>`;
      svg += `<text x="${predictedX + barWidth / 2}" y="${Math.max(top + 10, predictedY - 5)}" text-anchor="middle" fill="#08745a" font-size="10">${predictedValue.toFixed(1)}</text>`;
    }
    svg += `<text x="${center}" y="${baseline + 20}" text-anchor="middle" fill="#77758d" font-size="11">${repeatLabel}</text>`;
  });
  svg += `<line x1="${left}" y1="${top}" x2="${left}" y2="${baseline}" stroke="#77758d" /><line x1="${left}" y1="${baseline}" x2="${width - right}" y2="${baseline}" stroke="#77758d" /><text x="20" y="${top + plotHeight / 2}" transform="rotate(-90 20 ${top + plotHeight / 2})" text-anchor="middle" fill="#39364f" font-size="13" font-weight="700">기름 흡착량 (g)</text><text x="${left + plotWidth / 2}" y="${height - 12}" text-anchor="middle" fill="#39364f" font-size="12" font-weight="700">독립 실험 반복</text></svg>`;
  return `<section class="oil-validation-chart"><h3>예측값과 독립 실측값 그래프 비교</h3><p class="prediction-method-note">각 반복에서 초록색 막대는 예측값, 주황색 막대는 독립 실험의 실제 측정값입니다. 막대 높이를 직접 비교하세요.</p><div class="oil-validation-chart-scroll">${svg}</div><div class="prediction-chart-legend"><span><i class="chart-legend-dot validation"></i>독립 실측값</span><span><i class="chart-legend-dot predicted"></i>예측값</span></div></section>`;
}

function calculateOilPredictionValidationMetrics(prediction, actuals) {
  const errors = actuals.map((item) => prediction.estimate - item.value);
  const mae = errors.reduce((sum, error) => sum + Math.abs(error), 0) / errors.length;
  const rmse = Math.sqrt(errors.reduce((sum, error) => sum + error ** 2, 0) / errors.length);
  const bias = errors.reduce((sum, error) => sum + error, 0) / errors.length;
  const percentageErrors = actuals.filter((item) => item.value !== 0).map((item) => Math.abs(prediction.estimate - item.value) / Math.abs(item.value) * 100);
  const meanAbsolutePercentError = percentageErrors.length ? percentageErrors.reduce((sum, error) => sum + error, 0) / percentageErrors.length : null;
  const withinTen = actuals.filter((item) => item.value === 0 ? prediction.estimate === 0 : Math.abs(prediction.estimate - item.value) / Math.abs(item.value) <= 0.1).length;
  return { mae, rmse, bias, meanAbsolutePercentError, withinTen };
}

function renderOilPredictionValidation() {
  if (!oilPredictionValidationMeasurements) return;
  if (!oilPredictionCurrentPrediction) {
    oilPredictionValidationRun.disabled = true;
    oilPredictionValidationResults.innerHTML = '<p class="prediction-method-note">먼저 예측을 실행하면 독립 실험값과 비교할 수 있습니다.</p>';
    return;
  }
  const prediction = oilPredictionCurrentPrediction;
  if (prediction.material !== oilPredictionMaterial.value || Math.abs(prediction.targetTime - Number(oilPredictionTime.value)) > 1e-9) {
    oilPredictionValidationRun.disabled = true;
    oilPredictionValidationResults.innerHTML = '<p class="prediction-method-note">예측 조건을 바꿨습니다. 새 조건으로 기름 흡착량 예측을 다시 실행한 뒤 비교하세요.</p>';
    return;
  }
  oilPredictionValidationRun.disabled = false;
  renderOilPredictionChart();
  const selectedMaterial = oilPredictionValidationMaterial.value;
  const materialKey = normalizeOilMaterial(selectedMaterial);
  const actuals = oilPredictionValidationMeasurements.filter((item) => normalizeOilMaterial(item.material) === materialKey
    && Math.abs(item.time - prediction.targetTime) < 1e-6);
  if (!actuals.length) {
    oilPredictionValidationResults.innerHTML = `<p class="reliability-alert is-neutral"><strong>${escHtml(selectedMaterial || '선택한 물질')}의 ${prediction.targetTime}시간 실측값을 찾지 못했습니다.</strong><span>검증 파일에서 예측 물질에 대응하는 이름을 선택하고, 같은 시간의 측정값이 있는지 확인하세요. 다른 시간의 값은 비교에 사용하지 않습니다.</span></p>`;
    return;
  }
  const { mae, rmse, bias, meanAbsolutePercentError, withinTen } = calculateOilPredictionValidationMetrics(prediction, actuals);
  const format = (value) => Number(value).toFixed(2);
  const smallSampleNote = actuals.length < 3
    ? '<p class="reliability-alert is-neutral"><strong>검증 반복값이 적어 참고용으로만 해석하세요.</strong><span>이 비교는 독립 실험의 정확도를 확정하거나 이후 실험의 성공 확률을 뜻하지 않습니다.</span></p>'
    : '';
  const rows = actuals.map((item, index) => {
    const error = prediction.estimate - item.value;
    const percent = item.value === 0 ? '계산 불가 (실측값 0)' : `${(Math.abs(error) / Math.abs(item.value) * 100).toFixed(2)}%`;
    return `<tr><td>${index + 1}</td><td>${format(prediction.targetTime)}</td><td>${format(prediction.estimate)}</td><td>${format(item.value)}</td><td>${error > 0 ? '+' : ''}${format(error)}</td><td>${percent}</td></tr>`;
  }).join('');
  const comparisonChart = makeOilValidationComparisonChart(prediction.estimate, actuals);
  oilPredictionValidationResults.innerHTML = `<div class="reliability-counts"><span>독립 실험 반복값 <strong>${actuals.length}개</strong></span><span>검증 조건 <strong>${escHtml(selectedMaterial)} · ${format(prediction.targetTime)}시간</strong></span></div><div class="simulation-comparison-summary"><div><span>예측 흡착량</span><strong>${format(prediction.estimate)} g</strong></div><div><span>실측 평균</span><strong>${format(averageValues(actuals.map((item) => item.value)))} g</strong></div><div><span>평균 절대 오차 (MAE)</span><strong>${format(mae)} g</strong></div><div><span>제곱평균제곱근 오차 (RMSE)</span><strong>${format(rmse)} g</strong></div><div><span>평균 오차 (예측−실측)</span><strong>${bias > 0 ? '+' : ''}${format(bias)} g</strong></div><div><span>평균 절대 오차율</span><strong>${meanAbsolutePercentError === null ? '계산 불가 (실측값 0)' : `${meanAbsolutePercentError.toFixed(2)}%`}</strong></div><div><span>실측값 ±10% 이내</span><strong>${withinTen} / ${actuals.length}</strong></div></div>${smallSampleNote}${comparisonChart}<div class="prediction-table-wrap"><table class="prediction-table"><thead><tr><th>반복</th><th>시간 (시간)</th><th>예측값 (g)</th><th>독립 실측값 (g)</th><th>오차 (예측−실측)</th><th>절대 오차율</th></tr></thead><tbody>${rows}</tbody></table></div><p class="prediction-method-note">MAE·RMSE는 예측값과 독립 실험 반복값의 차이를 요약합니다. 오차가 작을수록 이 검증 자료에 가까웠다는 뜻이며, 같은 조건의 다른 반복 실험에서도 같은 정확도를 보장하지는 않습니다.</p>`;
}

function handleOilPredictionConditionChange() {
  if (!oilPredictionCurrentPrediction) return;
  const isCurrent = oilPredictionCurrentPrediction.material === oilPredictionMaterial.value
    && Math.abs(oilPredictionCurrentPrediction.targetTime - Number(oilPredictionTime.value)) <= 1e-9;
  if (!isCurrent) {
    oilPredictionValidationRun.disabled = true;
    oilPredictionChartNote.textContent = '예측 조건을 바꿨습니다. 현재 입력으로 다시 예측하면 그래프가 갱신됩니다.';
    oilPredictionChartOutput.replaceChildren();
    if (oilPredictionValidationMeasurements) renderOilPredictionValidation();
    return;
  }
  if (oilPredictionValidationMeasurements) renderOilPredictionValidation();
  else renderOilPredictionChart();
}

async function handlePredictionFiles(files) {
  const selectedFiles = Array.from(files || []);
  if (!selectedFiles.length) return;
  stopPredictionAnimation();
  predictionValidationResults.replaceChildren();
  predictionValidationGroups = null;
  predictionValidationFile.value = '';
  predictionValidationStatus.classList.remove('is-error');
  predictionValidationStatus.textContent = '새 예측 자료를 불러옵니다. 비교할 독립 실험 파일도 다시 선택하세요.';
  predictionForm.hidden = true;
  predictionChartPanel.hidden = true;
  predictionVisual.hidden = true;
  predictionVisualButton.disabled = true;
  predictionForecasts = [];
  predictionTimeline = [];
  predictionForecastConditions = null;
  predictionGroups = {};
  predictionFileStatus.classList.remove('is-error');
  predictionResult.innerHTML = '<p>엑셀 자료를 읽고 있습니다…</p>';
  const invalidFile = selectedFiles.find((file) => !/\.(xlsx|xls)$/i.test(file.name));
  if (invalidFile) {
    predictionFileStatus.textContent = '엑셀 파일(.xlsx, .xls)만 올릴 수 있습니다.';
    predictionFileStatus.classList.add('is-error');
    predictionResult.innerHTML = '<p class="graph-error">엑셀 형식이 아닌 파일입니다.</p>';
    return;
  }
  try {
    const groupSets = await Promise.all(selectedFiles.map(async (file) => {
      const workbook = readExcelWorkbook(await file.arrayBuffer());
      if (!isMagnesiumWorkbook(workbook, file.name)) {
        throw new Error(`${file.name}: 마그네슘 처리군과 생장·잎·꽃 자료가 들어 있는 실험 엑셀을 선택해 주세요.`);
      }
      return readPredictionMeasurements(workbook);
    }));
    predictionGroups = mergePredictionMeasurementGroups(groupSets);
    const days = Object.values(predictionGroups).flatMap((group) => Object.values(group).flatMap((points) => points.map((point) => point.day)));
    if (!days.length) throw new Error('조건, 측정 날짜, 숫자 결과값을 찾지 못했습니다.');
    const measurementCount = Object.values(predictionGroups).flatMap((group) => Object.values(group)).flat().reduce((sum, point) => sum + (point.values?.length || 1), 0);
    const lastDay = Math.max(...days);
    predictionTargetDay.min = '1';
    predictionTargetDay.max = '365';
    predictionTargetDay.value = String(Math.min(365, Math.floor(lastDay) + 7));
    predictionForm.hidden = false;
    predictionFileStatus.classList.remove('is-error');
    predictionFileStatus.textContent = `${selectedFiles.length}개 반복 실험 파일에서 ${Object.keys(predictionGroups).length}개 처리 조건, ${measurementCount}개 측정값을 읽었습니다. 마지막 관측은 ${lastDay}일차입니다.`;
    predictionResult.innerHTML = '<p>예측할 날짜를 입력한 뒤 계산을 눌러 주세요.</p>';
  } catch (error) {
    predictionFileStatus.textContent = '파일을 읽지 못했습니다.';
    predictionFileStatus.classList.add('is-error');
    predictionResult.innerHTML = `<p class="graph-error">${escHtml(error.message)}</p>`;
  }
}

function mergePredictionMeasurementGroups(groupSets) {
  const pooled = {};
  groupSets.forEach((groups) => {
    Object.entries(groups).forEach(([category, metrics]) => {
      pooled[category] ||= {};
      Object.entries(metrics).forEach(([metric, points]) => {
        pooled[category][metric] ||= [];
        points.forEach((point) => {
          const values = (point.values || [point.value]).filter(Number.isFinite);
          values.forEach((value) => pooled[category][metric].push({ day: point.day, value }));
        });
      });
    });
  });
  Object.values(pooled).forEach((metrics) => Object.keys(metrics).forEach((metric) => {
    const byDay = new Map();
    metrics[metric].forEach(({ day, value }) => {
      if (!byDay.has(day)) byDay.set(day, []);
      byDay.get(day).push(value);
    });
    metrics[metric] = [...byDay.entries()]
      .map(([day, values]) => ({ day, value: averageValues(values), values, n: values.length }))
      .sort((left, right) => left.day - right.day);
  }));
  return pooled;
}

function readPredictionMeasurements(workbook) {
  const groups = {};
  const countMetrics = new Set(['leaves', 'buds', 'flowers', 'pods']);
  workbook.SheetNames.forEach((sheetName) => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1, defval: '' });
    if (rows.length < 2) return;
    const sheetKind = /잎|leaf/i.test(sheetName) ? 'leaves' : /꽃|봉오리|꼬투리|열매|flower|bud|pod/i.test(sheetName) ? 'flowers' : /길이|생장|height|length/i.test(sheetName) ? 'length' : '';
    const metricColumns = new Map();
    (rows[0] || []).forEach((header, column) => {
      const label = String(header ?? '').replace(/\s+/g, '');
      if (/시든잎|마른잎|wilted/i.test(label)) return;
      if (/꼬투리|열매|pods?/i.test(label)) metricColumns.set('pods', column);
      else if (/꽃봉오리|봉오리|buds?/i.test(label)) metricColumns.set('buds', column);
      else if (/꽃개화|개화수|개화|flowers?|bloom/i.test(label)) metricColumns.set('flowers', column);
      else if (/잎수|잎개수|leaves?/i.test(label)) metricColumns.set('leaves', column);
      else if (/생장길이|식물길이|길이|height|length/i.test(label)) metricColumns.set('length', column);
    });
    if (!metricColumns.size && sheetKind === 'length') metricColumns.set('length', 3);
    if (!metricColumns.size && sheetKind === 'leaves') metricColumns.set('leaves', 3);
    if (!metricColumns.size && sheetKind === 'flowers') {
      metricColumns.set('buds', 3);
      metricColumns.set('flowers', 4);
      metricColumns.set('pods', 5);
    }
    if (!metricColumns.size) return;

    let currentDay = '';
    rows.slice(1).forEach((row) => {
      if (String(row[0] ?? '').trim()) currentDay = String(row[0]).trim();
      const day = parseDayValue(currentDay);
      const category = categoryKey(row[2]);
      if (!category || !Number.isFinite(day) || day <= 0) return;
      metricColumns.forEach((column, metric) => {
        const raw = String(row[column] ?? '').trim();
        const noCount = /^(?:-|—|없음|없다|미발생)$/i.test(raw);
        const value = raw === '' || noCount
          ? (countMetrics.has(metric) ? 0 : NaN)
          : parseSimulationNumber(raw);
        if (!Number.isFinite(value)) return;
        groups[category] ||= {};
        groups[category][metric] ||= [];
        groups[category][metric].push({ day, value });
      });
    });
  });

  Object.values(groups).forEach((group) => Object.keys(group).forEach((metric) => {
    const byDay = new Map();
    group[metric].forEach(({ day, value }) => {
      if (!byDay.has(day)) byDay.set(day, []);
      byDay.get(day).push(value);
    });
    group[metric] = [...byDay.entries()].map(([day, values]) => ({ day, value: averageValues(values), values, n: values.length })).sort((a, b) => a.day - b.day);
  }));
  return groups;
}

async function handlePredictionValidationFiles(files) {
  const selectedFiles = Array.from(files || []);
  if (!selectedFiles.length) return;
  predictionValidationGroups = null;
  predictionValidationResults.replaceChildren();
  predictionValidationStatus.classList.remove('is-error');
  const invalidFile = selectedFiles.find((file) => !/\.(xlsx|xls)$/i.test(file.name));
  if (invalidFile) {
    predictionValidationStatus.textContent = '검증 자료는 엑셀 파일(.xlsx, .xls)로 선택해 주세요.';
    predictionValidationStatus.classList.add('is-error');
    return;
  }
  try {
    const groupSets = await Promise.all(selectedFiles.map(async (file) => {
      const workbook = readExcelWorkbook(await file.arrayBuffer());
      if (!isMagnesiumWorkbook(workbook, file.name)) throw new Error(`${file.name}: 마그네슘 처리군이 포함된 강낭콩 실험 엑셀을 선택해 주세요.`);
      return readPredictionMeasurements(workbook);
    }));
    predictionValidationGroups = mergePredictionMeasurementGroups(groupSets);
    if (!Object.keys(predictionValidationGroups).length) throw new Error('처리군, 날짜, 측정값을 찾지 못했습니다.');
    if (measurementSignature(predictionValidationGroups) === measurementSignature(predictionGroups)) throw new Error('학습에 사용한 자료와 같은 측정값입니다. 별도로 수행한 반복 실험 자료를 선택해 주세요.');
    const measurementCount = Object.values(predictionValidationGroups).flatMap((group) => Object.values(group)).flat().reduce((sum, point) => sum + (point.values?.length || 1), 0);
    predictionValidationStatus.textContent = `${selectedFiles.length}개 독립 실험 파일에서 ${measurementCount}개 반복 측정값을 읽었습니다. 예측 학습 자료에는 추가하지 않았습니다.`;
    renderPredictionExternalValidation();
  } catch (error) {
    predictionValidationGroups = null;
    predictionValidationStatus.textContent = error.message || '검증 파일을 읽지 못했습니다.';
    predictionValidationStatus.classList.add('is-error');
  }
}

function magnesiumDoseForCategory(category) {
  const doses = {
    '증류수 대조군': 0,
    '마그네슘 결핍 저농도': 0.5,
    '저-중간농도': 1,
    '최적농도': 2,
    '자연드림 생수': 3.7,
    '과다농도': 4,
    '고농도': 6
  };
  return doses[categoryKey(category)];
}

function renderPredictionExternalValidation() {
  if (!predictionValidationGroups) {
    predictionValidationResults.replaceChildren();
    return;
  }
  if (measurementSignature(predictionValidationGroups) === measurementSignature(predictionGroups)) {
    predictionValidationResults.innerHTML = '<p class="reliability-alert is-neutral"><strong>학습 자료와 같은 측정값이라 독립 검증으로 볼 수 없습니다.</strong><span>별도로 수행한 반복 실험 자료를 사용하세요.</span></p>';
    return;
  }
  if (!predictionTimeline.length) {
    predictionValidationResults.innerHTML = '<p class="prediction-method-note">검증 자료를 읽었습니다. 예측을 실행하면 실제값과 비교합니다.</p>';
    return;
  }
  const requestedDose = Number(predictionMagnesiumDose.value);
  const requestedTemperature = Number(predictionTemperature.value);
  if (!predictionForecastConditions
      || predictionForecastConditions.targetDay !== Number(predictionTargetDay.value)
      || predictionForecastConditions.magnesiumDose !== requestedDose
      || predictionForecastConditions.temperature !== requestedTemperature) {
    predictionValidationResults.innerHTML = '<p class="prediction-method-note">날짜·농도·온도 입력을 바꿨습니다. 새 조건으로 예측을 다시 실행한 뒤 비교하세요.</p>';
    return;
  }
  const validationTemperature = Number(predictionValidationTemperature.value);
  if (!Number.isFinite(validationTemperature)) {
    predictionValidationResults.innerHTML = '<p class="prediction-method-note">독립 실험의 평균 온도를 입력해야 온도 조건을 확인할 수 있습니다.</p>';
    return;
  }
  if (Math.abs(validationTemperature - requestedTemperature) > 0.01) {
    predictionValidationResults.innerHTML = `<p class="reliability-alert is-neutral"><strong>온도 조건이 달라 비교하지 않았습니다.</strong><span>예측 조건은 ${requestedTemperature.toFixed(1)}°C, 검증 실험은 ${validationTemperature.toFixed(1)}°C입니다. 같은 온도 조건의 자료를 입력하세요.</span></p>`;
    return;
  }
  const category = Object.keys(predictionValidationGroups).find((item) => {
    const dose = magnesiumDoseForCategory(item);
    return Number.isFinite(dose) && Math.abs(dose - requestedDose) < 0.001;
  });
  if (!category) {
    predictionValidationResults.innerHTML = `<p class="reliability-alert is-neutral"><strong>${requestedDose} mM와 정확히 같은 처리군이 검증 자료에 없습니다.</strong><span>다른 농도군의 값을 같은 조건인 것처럼 비교하지 않았습니다.</span></p>`;
    return;
  }
  const labels = { length: '생장 길이', leaves: '잎 수', buds: '꽃봉오리 수', flowers: '꽃 수', pods: '꼬투리 수' };
  const metrics = ['length', 'leaves', 'buds', 'flowers', 'pods'];
  const observations = [];
  metrics.forEach((metric) => {
    const points = predictionValidationGroups[category]?.[metric] || [];
    points.forEach((point) => {
      if (!Number.isInteger(point.day) || point.day > predictionTimeline.length) return;
      const plant = predictionTimeline[point.day - 1];
      const predicted = plant?.[metric];
      if (!Number.isFinite(predicted) || !Number.isFinite(point.value)) return;
      const actualValues = (point.values || [point.value]).filter(Number.isFinite);
      const errors = actualValues.map((actual) => predicted - actual);
      const agreementCount = actualValues.filter((actual) => actual === 0 ? predicted === 0 : Math.abs(predicted - actual) / Math.abs(actual) <= 0.1).length;
      observations.push({ metric, day: point.day, predicted, actual: point.value, n: actualValues.length, mae: averageValues(errors.map(Math.abs)), rmse: Math.sqrt(averageValues(errors.map((error) => error ** 2))), bias: averageValues(errors), agreementCount, agreementDenominator: actualValues.length });
    });
  });
  if (!observations.length) {
    predictionValidationResults.innerHTML = `<p class="reliability-alert is-neutral"><strong>${category}, ${predictionTimeline.length}일 이내에 비교할 날짜와 항목이 없습니다.</strong><span>검증 파일의 관측 날짜가 예측 기간 안에 있는지 확인하세요.</span></p>`;
    return;
  }
  const summaryRows = metrics.map((metric) => {
    const rows = observations.filter((item) => item.metric === metric);
    if (!rows.length) return '';
    const n = rows.reduce((sum, item) => sum + item.n, 0);
    const mae = averageValues(rows.flatMap((item) => Array(item.n).fill(item.mae)));
    const rmse = Math.sqrt(averageValues(rows.flatMap((item) => Array(item.n).fill(item.rmse ** 2))));
    const bias = averageValues(rows.flatMap((item) => Array(item.n).fill(item.bias)));
    const agree = rows.reduce((sum, item) => sum + item.agreementCount, 0);
    return `<tr><th scope="row">${labels[metric]}</th><td>${rows.length}</td><td>${n}</td><td>${mae.toFixed(2)}</td><td>${rmse.toFixed(2)}</td><td>${bias.toFixed(2)}</td><td>${(agree / n * 100).toFixed(1)}%</td></tr>`;
  }).join('');
  const detailRows = observations.map((item) => `<tr><th scope="row">${labels[item.metric]}</th><td>${item.day}일</td><td>${item.n}</td><td>${item.predicted.toFixed(2)}</td><td>${item.actual.toFixed(2)}</td><td>${(item.predicted - item.actual).toFixed(2)}</td></tr>`).join('');
  predictionValidationResults.innerHTML = `<p class="prediction-method-note">비교 조건: ${category} (${requestedDose} mM), ${requestedTemperature.toFixed(1)}°C. 독립 자료의 각 관측일에 해당하는 예측값을 비교했습니다.</p><div class="prediction-table-wrap"><table class="prediction-table"><thead><tr><th>항목</th><th>비교 날짜</th><th>독립 측정 수</th><th>MAE</th><th>RMSE</th><th>편향<br>(예측−실제)</th><th>10% 이내 일치율</th></tr></thead><tbody>${summaryRows}</tbody></table></div><details class="validation-details"><summary>날짜별 비교값 보기</summary><div class="prediction-table-wrap"><table class="prediction-table"><thead><tr><th>항목</th><th>날짜</th><th>측정 수</th><th>예측값</th><th>독립 자료 평균</th><th>오차</th></tr></thead><tbody>${detailRows}</tbody></table></div></details><p class="prediction-method-note">MAE·RMSE는 독립 반복 개체값과 날짜별 예측값의 오차입니다. 일치율은 각 독립 측정값 대비 상대 오차가 10% 이내인 비율이며, 정확도 확률을 뜻하지 않습니다. 기온은 검증 파일에 열이 없어 입력한 평균 온도가 예측 조건과 일치하는지 확인했습니다.</p>`;
}

function predictLinearTrend(points, targetDay) {
  const recent = points.slice(-4);
  if (!recent.length) return null;
  if (recent.length === 1) return Math.max(0, recent[0].value);
  const meanDay = averageValues(recent.map((point) => point.day));
  const meanValue = averageValues(recent.map((point) => point.value));
  const denominator = recent.reduce((sum, point) => sum + (point.day - meanDay) ** 2, 0);
  const slope = denominator === 0 ? 0 : recent.reduce((sum, point) => sum + (point.day - meanDay) * (point.value - meanValue), 0) / denominator;
  return Math.max(0, meanValue + slope * (targetDay - meanDay));
}

function medianPredictionValue(values) {
  const sorted = values.filter(Number.isFinite).sort((left, right) => left - right);
  if (!sorted.length) return 0;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function predictLengthTrend(points, targetDay) {
  const ordered = points.filter((point) => Number.isFinite(point.day) && Number.isFinite(point.value))
    .slice().sort((left, right) => left.day - right.day);
  if (!ordered.length) return null;
  const last = ordered[ordered.length - 1];
  if (targetDay <= last.day) return predictLinearTrend(ordered, targetDay);

  const intervals = ordered.slice(1).map((point, index) => {
    const previous = ordered[index];
    return (point.value - previous.value) / (point.day - previous.day);
  }).filter(Number.isFinite);
  const recentPositiveRates = intervals.slice(-5).filter((rate) => rate > 0);
  const positiveRates = intervals.filter((rate) => rate > 0);
  const growthRate = medianPredictionValue(recentPositiveRates.length ? recentPositiveRates : positiveRates);
  if (growthRate <= 0) return Math.max(0, last.value);

  // Continue from observed height, while gradually reducing the estimated rate as the plant matures.
  const daysAfterLastObservation = targetDay - last.day;
  const growthTaperDays = 120;
  const additionalLength = growthRate * growthTaperDays * (1 - Math.exp(-daysAfterLastObservation / growthTaperDays));
  return Math.max(0, last.value + additionalLength);
}

function predictSeriesAtDay(points, day, metric = '') {
  if (!points?.length) return null;
  if (day <= points[0].day) return Math.max(0, points[0].value);
  const nextIndex = points.findIndex((point) => point.day >= day);
  if (nextIndex < 0) return metric === 'length'
    ? predictLengthTrend(points, day)
    : predictLinearTrend(points, day);
  const right = points[nextIndex];
  if (right.day === day) return Math.max(0, right.value);
  const left = points[nextIndex - 1];
  const fraction = (day - left.day) / (right.day - left.day);
  return Math.max(0, left.value + (right.value - left.value) * fraction);
}

const magnesiumDoseAnchors = [
  ['증류수 대조군', 0], ['마그네슘 결핍 저농도', 0.5], ['저-중간농도', 1],
  ['최적농도', 2], ['자연드림 생수', 3.7], ['과다농도', 4], ['고농도', 6]
];

function getTemperatureAdjustedDay(targetDay, temperature) {
  const baseTemperature = 10;
  const referenceTemperature = 25;
  // Do not keep accelerating development above the bean growth optimum.
  const cappedTemperature = Math.min(referenceTemperature, temperature);
  const heatUnitsPerDay = Math.max(0, cappedTemperature - baseTemperature);
  return Math.max(1, targetDay * heatUnitsPerDay / (referenceTemperature - baseTemperature));
}

function interpolatePredictionFactor(value, anchors) {
  if (value <= anchors[0][0]) return anchors[0][1];
  for (let index = 1; index < anchors.length; index += 1) {
    const [rightValue, rightFactor] = anchors[index];
    if (value > rightValue) continue;
    const [leftValue, leftFactor] = anchors[index - 1];
    const ratio = (value - leftValue) / (rightValue - leftValue);
    return leftFactor + (rightFactor - leftFactor) * ratio;
  }
  return anchors[anchors.length - 1][1];
}

function getMagnesiumStressFactor(dose) {
  if (dose <= 6) return 1;
  // Common-bean literature reports lower biomass at 8 mM than at 6 mM.
  // The 0.90 factor is a scenario estimate because the paper did not report these app metrics.
  return interpolatePredictionFactor(dose, [[6, 1], [8, 0.90]]);
}

function getVegetativeHeatFactor(temperature) {
  return interpolatePredictionFactor(temperature, [[10, 1], [25, 1], [30, 1], [35, 0.84], [40, 0.60], [45, 0.30], [50, 0.05]]);
}

function getReproductiveHeatFactor(temperature) {
  return interpolatePredictionFactor(temperature, [[10, 1], [24, 1], [35, 0.78], [40, 0.40], [45, 0.10], [50, 0.02]]);
}

function getEstimatedHeatDeathDay(temperature) {
  if (temperature < 45) return null;
  // Scenario assumption only: the cited study measured stress after 2 days at 45°C
  // and measured whole plants after a 24-hour 50°C step, but did not report a death date.
  return Math.max(2, Math.round(3 - (temperature - 45) / 5));
}

function interpolateMagnesiumDose(groups, metric, dose, day) {
  const available = magnesiumDoseAnchors.map(([category, concentration]) => ({
    concentration,
    value: predictSeriesAtDay(groups[category]?.[metric], day, metric)
  })).filter((item) => item.value !== null && Number.isFinite(item.value));
  if (!available.length) return null;
  if (dose <= available[0].concentration) return available[0].value;
  if (dose >= available[available.length - 1].concentration) return available[available.length - 1].value;
  for (let index = 1; index < available.length; index += 1) {
    const right = available[index];
    if (dose > right.concentration) continue;
    const left = available[index - 1];
    const proportion = (dose - left.concentration) / (right.concentration - left.concentration);
    return left.value + (right.value - left.value) * proportion;
  }
  return available[available.length - 1].value;
}

function makePredictionPlant(groups, targetDay, dose, temperature) {
  const estimatedDeathDay = getEstimatedHeatDeathDay(temperature);
  if (estimatedDeathDay !== null && targetDay >= estimatedDeathDay) {
    return {
      category: '예측 강낭콩 1개체', isDead: true, deathDay: estimatedDeathDay,
      length: null, leaves: null, buds: null, flowers: null, pods: null
    };
  }
  const adjustedDay = getTemperatureAdjustedDay(targetDay, temperature);
  const magnesiumStress = getMagnesiumStressFactor(dose);
  const vegetativeHeatStress = getVegetativeHeatFactor(temperature);
  const reproductiveHeatStress = getReproductiveHeatFactor(temperature);
  const plant = { category: '예측 강낭콩 1개체', isDead: false, deathDay: estimatedDeathDay };
  ['length', 'leaves', 'buds', 'flowers', 'pods'].forEach((metric) => {
    const doseEstimate = interpolateMagnesiumDose(groups, metric, dose, adjustedDay);
    if (doseEstimate === null) {
      plant[metric] = null;
      return;
    }
    const temperatureFactor = ['buds', 'flowers', 'pods'].includes(metric)
      ? reproductiveHeatStress
      : vegetativeHeatStress;
    const temperatureEstimate = doseEstimate * magnesiumStress * temperatureFactor;
    plant[metric] = metric === 'length'
      ? Number(Math.max(0, temperatureEstimate).toFixed(1))
      : Math.round(Math.max(0, temperatureEstimate));
  });
  return ['length', 'leaves', 'buds', 'flowers', 'pods'].some((metric) => typeof plant[metric] === 'number') ? plant : null;
}

function formatPredictionValue(value, metric) {
  if (value === null || !Number.isFinite(value)) return '자료 없음';
  return metric === 'length' ? `${value.toFixed(1)} cm` : `${value}개`;
}

function renderPredictionResult(targetDay, dose, temperature) {
  const metrics = [
    ['length', '생장 길이'], ['leaves', '잎 수'], ['buds', '꽃봉오리 수'], ['flowers', '꽃 개화 수'], ['pods', '열매(꼬투리) 수']
  ];
  const plant = predictionTimeline[targetDay - 1] || predictionTimeline.filter(Boolean).at(-1);
  const metricCards = metrics.map(([key, label]) => `<div><span>${label}</span><strong>${plant?.isDead ? 'X' : formatPredictionValue(plant?.[key] ?? null, key)}</strong></div>`).join('');
  const tableRows = predictionTimeline.map((dailyPlant, index) => {
    const dayLabel = dailyPlant?.isDead ? `${index + 1}일차 · 고사 추정` : `${index + 1}일차`;
    const values = dailyPlant?.isDead
      ? metrics.map(() => '<td class="prediction-dead-cell">X</td>').join('')
      : metrics.map(([key]) => `<td>${formatPredictionValue(dailyPlant?.[key] ?? null, key)}</td>`).join('');
    return `<tr${dailyPlant?.isDead ? ' class="prediction-dead-row"' : ''}><th scope="row">${dayLabel}</th>${values}</tr>`;
  }).join('');
  const magnesiumPerWatering = Number((dose * 0.08).toFixed(3));
  const magnesiumFactor = getMagnesiumStressFactor(dose);
  const heatFactor = getVegetativeHeatFactor(temperature);
  const reproductiveFactor = getReproductiveHeatFactor(temperature);
  const estimatedDeathDay = getEstimatedHeatDeathDay(temperature);
  const deathSummary = estimatedDeathDay === null
    ? '현재 입력 범위에서는 고사 날짜를 추정하지 않습니다.'
    : `고온을 매일 일정하게 받는다고 가정하면 ${estimatedDeathDay}일차부터 표에 X(모델상 고사 추정)를 표시합니다.`;
  const magnesiumExplanation = dose > 6
    ? `8 mM 강낭콩 생체량 감소 경향을 참고한 Mg 스트레스 시나리오 계수 약 ${magnesiumFactor.toFixed(2)}`
    : 'Mg 농도 6 mM 이하 구간은 업로드한 실험값을 사용';
  const heatExplanation = temperature > 30
    ? `고온 시나리오 계수: 잎·길이 ${heatFactor.toFixed(2)}, 꽃·꼬투리 ${reproductiveFactor.toFixed(2)}`
    : '30°C 이하 고온 감쇠 계수 1.00';
  predictionResult.innerHTML = `<h2>1~${targetDay}일차 예상 · 강낭콩 한 개체</h2><p>마그네슘 ${dose.toFixed(1)} mM · 회당 약 ${magnesiumPerWatering} mmol · 평균 온도 ${temperature.toFixed(1)}°C · 물 2일마다 80 mL</p>${estimatedDeathDay !== null ? `<p class="prediction-death-note">${deathSummary} 이 날짜는 문헌에서 확인한 사망일이 아니라 시뮬레이션용 가정입니다.</p>` : ''}<div class="prediction-metric-grid">${metricCards}</div><div class="prediction-table-wrap prediction-timeline-wrap"><table class="prediction-table"><thead><tr><th>날짜</th>${metrics.map(([, label]) => `<th>${label}</th>`).join('')}</tr></thead><tbody>${tableRows}</tbody></table></div><p class="prediction-method-note">위 표는 1일부터 입력한 날짜까지 매일의 예상값입니다. 적산온도 보정 유효일 = max(1, 입력일 × (min(온도, 25)−10) ÷ 15)로 두어 25°C 초과가 발달을 더 빠르게 만들지 않게 했습니다. 마지막 관측 뒤 길이는 최근 관측의 양의 생장률을 바탕으로 완만히 이어지며, 120일 시간상수로 증가 속도가 줄어듭니다. 날짜별 길이 곡선은 외삽 가정입니다. ${magnesiumExplanation}. ${heatExplanation}. ${deathSummary} 35~50°C와 6 mM 초과 Mg의 계수는 외부 문헌의 스트레스 경향을 맞춘 시나리오 값이며, 동일 조건에서 측정한 수치가 아닙니다.</p>`;
}

function renderPredictionAxisChart() {
  if (!predictionForecastConditions || !predictionTimeline.length) {
    predictionChartNote.textContent = '먼저 예측을 실행하면 그래프를 그릴 수 있습니다.';
    predictionChartOutput.replaceChildren();
    return;
  }
  const xKey = predictionChartXAxis.value;
  const metric = predictionChartYAxis.value;
  const conditions = predictionForecastConditions;
  const xLabels = { day: '날짜 (일차)', dose: '마그네슘 농도 (mM)', temperature: '평균 온도 (°C)' };
  const metricLabels = { length: '생장 길이', leaves: '잎 수', buds: '꽃봉오리 수', flowers: '꽃 개화 수', pods: '열매(꼬투리) 수' };
  const metricUnit = metric === 'length' ? 'cm' : '개';
  let points;
  if (xKey === 'day') {
    points = predictionTimeline.map((plant, index) => ({
      x: index + 1,
      y: plant?.isDead ? null : plant?.[metric],
      status: plant?.isDead ? '고사 추정' : '예측값'
    }));
    predictionChartNote.textContent = `날짜 1~${conditions.targetDay}일을 x축에 표시했습니다. 마그네슘 ${conditions.magnesiumDose.toFixed(1)} mM과 평균 온도 ${conditions.temperature.toFixed(1)}°C는 고정했습니다.`;
  } else if (xKey === 'dose') {
    const doses = [...new Set([0, 0.5, 1, 2, 3.7, 4, 6, 8, conditions.magnesiumDose])].sort((a, b) => a - b);
    points = doses.map((dose) => {
      const plant = makePredictionPlant(predictionGroups, conditions.targetDay, dose, conditions.temperature);
      return { x: dose, y: plant?.isDead ? null : plant?.[metric], status: plant?.isDead ? '고사 추정' : '예측값' };
    });
    predictionChartNote.textContent = `${conditions.targetDay}일차와 평균 온도 ${conditions.temperature.toFixed(1)}°C를 고정하고, 마그네슘 농도를 실험 기준점에서 바꿔 계산했습니다. 8 mM 점은 외부 경향을 반영한 시나리오 추정입니다.`;
  } else {
    const temperatures = [...new Set([10, 15, 20, 25, 30, 35, conditions.temperature])].sort((a, b) => a - b);
    points = temperatures.map((temperature) => {
      const plant = makePredictionPlant(predictionGroups, conditions.targetDay, conditions.magnesiumDose, temperature);
      return { x: temperature, y: plant?.isDead ? null : plant?.[metric], status: plant?.isDead ? '고사 추정' : '예측값' };
    });
    predictionChartNote.textContent = `${conditions.targetDay}일차와 마그네슘 ${conditions.magnesiumDose.toFixed(1)} mM을 고정하고, 10~35°C 구간의 온도별 시나리오를 계산했습니다. 고사 추정 지점은 선 그래프에서 제외했습니다.`;
  }
  const validPoints = points.filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
  if (!validPoints.length) {
    predictionChartOutput.innerHTML = '<p class="graph-error">선택한 축 조합에서 그래프로 그릴 숫자 예측값이 없습니다.</p>';
    return;
  }
  const width = 720, height = 360, left = 76, right = 24, top = 24, bottom = 62;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const minX = Math.min(...validPoints.map((point) => point.x));
  const maxX = Math.max(...validPoints.map((point) => point.x));
  const rawMinY = Math.min(...validPoints.map((point) => point.y));
  const rawMaxY = Math.max(...validPoints.map((point) => point.y));
  const xPadding = (maxX - minX || Math.max(Math.abs(minX) * 0.1, 1)) * 0.04;
  const yPadding = (rawMaxY - rawMinY || Math.max(Math.abs(rawMinY) * 0.1, 1)) * 0.12;
  const xMin = minX - xPadding;
  const xMax = maxX + xPadding;
  const yMin = Math.max(0, rawMinY - yPadding);
  const yMax = rawMaxY + yPadding || 1;
  const yTickDigits = metric === 'length' || (yMax - yMin) / 4 < 1 ? 1 : 0;
  const xPos = (value) => left + ((value - xMin) / (xMax - xMin || 1)) * plotWidth;
  const yPos = (value) => top + ((yMax - value) / (yMax - yMin || 1)) * plotHeight;
  const formatAxisNumber = (value, key) => Number(value).toFixed(key === 'day' || key === 'dose' ? (key === 'day' ? 0 : 1) : 1);
  let svg = `<svg class="prediction-axis-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${xLabels[xKey]}에 따른 ${metricLabels[metric]} 예측 그래프">`;
  for (let index = 0; index <= 4; index += 1) {
    const ratio = index / 4;
    const value = yMin + (yMax - yMin) * ratio;
    const y = yPos(value);
    svg += `<line x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" stroke="#e7e4f0" />`;
    svg += `<text x="${left - 10}" y="${y + 4}" text-anchor="end" fill="#77758d" font-size="11">${value.toFixed(yTickDigits)}</text>`;
  }
  svg += `<line x1="${left}" y1="${top}" x2="${left}" y2="${height - bottom}" stroke="#77758d" />`;
  svg += `<line x1="${left}" y1="${height - bottom}" x2="${width - right}" y2="${height - bottom}" stroke="#77758d" />`;
  for (let index = 0; index <= 4; index += 1) {
    const value = xMin + (xMax - xMin) * (index / 4);
    const x = xPos(value);
    svg += `<line x1="${x}" y1="${height - bottom}" x2="${x}" y2="${height - bottom + 5}" stroke="#77758d" />`;
    svg += `<text x="${x}" y="${height - bottom + 21}" text-anchor="middle" fill="#77758d" font-size="11">${formatAxisNumber(value, xKey)}</text>`;
  }
  const linePath = validPoints.map((point, index) => `${index ? 'L' : 'M'} ${xPos(point.x)} ${yPos(point.y)}`).join(' ');
  if (validPoints.length > 1) svg += `<path d="${linePath}" fill="none" stroke="#7357e8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`;
  validPoints.forEach((point) => {
    svg += `<circle cx="${xPos(point.x)}" cy="${yPos(point.y)}" r="5" fill="#7357e8" stroke="white" stroke-width="2"><title>${xLabels[xKey]} ${formatAxisNumber(point.x, xKey)} · ${metricLabels[metric]} ${point.y.toFixed(metric === 'length' ? 1 : 0)} ${metricUnit}</title></circle>`;
  });
  svg += `<text x="${left + plotWidth / 2}" y="${height - 12}" text-anchor="middle" fill="#39364f" font-size="13" font-weight="700">${xLabels[xKey]}</text>`;
  svg += `<text x="18" y="${top + plotHeight / 2}" transform="rotate(-90 18 ${top + plotHeight / 2})" text-anchor="middle" fill="#39364f" font-size="13" font-weight="700">${metricLabels[metric]} (${metricUnit})</text></svg>`;
  const tableRows = points.map((point) => `<tr><td>${formatAxisNumber(point.x, xKey)}</td><td>${Number.isFinite(point.y) ? `${point.y.toFixed(metric === 'length' ? 1 : 0)} ${metricUnit}` : point.status}</td></tr>`).join('');
  predictionChartOutput.innerHTML = `${svg}<div class="prediction-chart-data-wrap"><table class="prediction-chart-data"><thead><tr><th>${xLabels[xKey]}</th><th>${metricLabels[metric]} (${metricUnit})</th></tr></thead><tbody>${tableRows}</tbody></table></div>`;
}

function getInterpolatedPredictionPlant(day) {
  if (!predictionTimeline.length) return null;
  const boundedDay = Math.max(1, Math.min(predictionTimeline.length, day));
  const firstDeadPlant = predictionTimeline.find((plant) => plant?.isDead);
  if (firstDeadPlant && boundedDay >= firstDeadPlant.deathDay) {
    return {
      day: boundedDay, category: '예측 강낭콩 1개체', isDead: true, deathDay: firstDeadPlant.deathDay,
      length: null, leaves: null, buds: null, flowers: null, pods: null
    };
  }
  const lowerDay = Math.floor(boundedDay);
  const upperDay = Math.min(predictionTimeline.length, lowerDay + 1);
  const firstAvailable = predictionTimeline.find(Boolean);
  const lower = predictionTimeline[lowerDay - 1] || firstAvailable;
  const upper = predictionTimeline[upperDay - 1] || lower;
  const ratio = boundedDay - lowerDay;
  const plant = { category: '예측 강낭콩 1개체', isDead: false };
  ['length', 'leaves', 'buds', 'flowers', 'pods'].forEach((metric) => {
    const start = lower?.[metric];
    const end = upper?.[metric];
    plant[metric] = Number.isFinite(start) && Number.isFinite(end)
      ? start + (end - start) * ratio
      : Number.isFinite(start) ? start : Number.isFinite(end) ? end : null;
  });
  return { day: boundedDay, ...plant };
}

function renderPredictionPlantAtDay(day) {
  const plant = getInterpolatedPredictionPlant(day);
  if (!plant) return;
  predictionDisplayedDay = plant.day;
  const elapsedHours = Math.floor((plant.day - 1) * 24 + 1e-6);
  const shownDay = Math.floor(elapsedHours / 24) + 1;
  const shownHour = elapsedHours % 24;
  const playbackStatus = predictionAnimationPlaying ? '재생 중' : '대기/일시정지';
  predictionVisualLabel.textContent = `${shownDay}일차 ${shownHour}시간 · ${plant.isDead ? 'X · 모델상 고사 추정' : playbackStatus} · 1초에 6시간`;
  if (plant.isDead) {
    predictionPlantGrid.innerHTML = `<article class="plant-card prediction-dead-card"><h3>강낭콩 한 개체 · 고사 추정</h3><div class="prediction-dead-visual">X</div><p>${plant.deathDay}일차부터 모델상 고사로 표시</p></article>`;
    return;
  }
  const model = {
    length: plant.length ?? 0,
    leaves: plant.leaves ?? 0,
    buds: plant.buds ?? 0,
    flowers: plant.flowers ?? 0,
    pods: plant.pods ?? 0
  };
  const stats = [
    ['길이', plant.length, 'length'], ['잎', plant.leaves, 'count'], ['봉오리', plant.buds, 'count'],
    ['꽃', plant.flowers, 'count'], ['꼬투리', plant.pods, 'count']
  ];
  predictionPlantGrid.innerHTML = `<article class="plant-card"><h3>강낭콩 한 개체</h3><div class="plant-scene">${makeBotanicalPlantSvg(model, predictionVisualMaxLength, 31)}</div><div class="plant-stats">${stats.map(([label, value, kind]) => `<span>${label} ${value === null ? '—' : kind === 'length' ? `${value.toFixed(1)}cm` : `${Math.round(value)}개`}</span>`).join('')}</div></article>`;
}

function playPredictionAnimation() {
  if (!predictionTimeline.length || predictionAnimationPlaying || predictionTimeline.length === 1) return;
  const totalDuration = (predictionTimeline.length - 1) * 4000;
  if (predictionAnimationElapsed >= totalDuration) predictionAnimationElapsed = 0;
  predictionAnimationPlaying = true;
  predictionAnimationStart = performance.now() - predictionAnimationElapsed;
  predictionAnimationFrame = requestAnimationFrame(updatePredictionAnimation);
}

function updatePredictionAnimation(now) {
  if (!predictionAnimationPlaying) return;
  predictionAnimationElapsed = now - predictionAnimationStart;
  const totalDuration = (predictionTimeline.length - 1) * 4000;
  const day = Math.min(predictionTimeline.length, 1 + predictionAnimationElapsed / 4000);
  renderPredictionPlantAtDay(day);
  if (predictionAnimationElapsed >= totalDuration) {
    predictionAnimationPlaying = false;
    predictionAnimationElapsed = totalDuration;
    predictionAnimationFrame = null;
    renderPredictionPlantAtDay(predictionTimeline.length);
    return;
  }
  predictionAnimationFrame = requestAnimationFrame(updatePredictionAnimation);
}

function pausePredictionAnimation() {
  if (!predictionAnimationPlaying) return;
  predictionAnimationElapsed = performance.now() - predictionAnimationStart;
  predictionAnimationPlaying = false;
  if (predictionAnimationFrame !== null) cancelAnimationFrame(predictionAnimationFrame);
  predictionAnimationFrame = null;
  renderPredictionPlantAtDay(predictionDisplayedDay);
}

function stopPredictionAnimation() {
  predictionAnimationPlaying = false;
  predictionAnimationElapsed = 0;
  if (predictionAnimationFrame !== null) cancelAnimationFrame(predictionAnimationFrame);
  predictionAnimationFrame = null;
  if (predictionTimeline.length) renderPredictionPlantAtDay(1);
}

function simulateBootstrapMean(model) {
  const sample = model.values;
  let total = 0;
  for (let index = 0; index < sample.length; index += 1) {
    total += sample[Math.floor(Math.random() * sample.length)];
  }
  return total / sample.length;
}

dataFile.addEventListener('change', () => handleFile(dataFile.files[0]));
graphType.addEventListener('change', () => {
  if (!currentRows) return;
  graphOutput.innerHTML = '';
  graphOutput.appendChild(makeChart(currentRows, currentFileName, graphType.value, selectedXColumn, selectedYColumn));
  renderReliabilityCheck();
});

function setAxisColumn(axis, columnIndex) {
  if (!currentRows) return;
  if (axis === 'x') selectedXColumn = columnIndex;
  else selectedYColumn = columnIndex;
  renderAxisPicker(currentRows[0]);
  graphOutput.innerHTML = '';
  try {
    graphOutput.appendChild(makeChart(currentRows, currentFileName, graphType.value, selectedXColumn, selectedYColumn));
  renderReliabilityCheck();
  } catch (error) {
    graphOutput.innerHTML = `<p class="graph-error">${error.message}</p>`;
  }
}

function renderAxisPicker(headers) {
  columnChips.innerHTML = headers.map((header, index) => `<button type="button" class="column-chip" draggable="true" data-column="${index}">${escHtml(header || `열 ${index + 1}`)}</button>`).join('');
  columnChips.querySelectorAll('.column-chip').forEach((chip) => {
    chip.addEventListener('dragstart', (event) => event.dataTransfer.setData('text/plain', chip.dataset.column));
    chip.addEventListener('click', () => setAxisColumn('x', Number(chip.dataset.column)));
  });
  xAxisDrop.innerHTML = `<span>x축</span><strong>${escHtml(headers[selectedXColumn] || `열 ${selectedXColumn + 1}`)}</strong>`;
  yAxisDrop.innerHTML = `<span>y축</span><strong>${escHtml(headers[selectedYColumn] || `열 ${selectedYColumn + 1}`)}</strong>`;
}

[xAxisDrop, yAxisDrop].forEach((dropZone) => {
  dropZone.addEventListener('dragover', (event) => {
    event.preventDefault();
    dropZone.classList.add('is-dragging');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('is-dragging'));
  dropZone.addEventListener('drop', (event) => {
    event.preventDefault();
    dropZone.classList.remove('is-dragging');
    setAxisColumn(dropZone.dataset.axis, Number(event.dataTransfer.getData('text/plain')));
  });
});
['dragenter', 'dragover'].forEach((name) => dropZone.addEventListener(name, (event) => {
  event.preventDefault();
  dropZone.classList.add('is-dragging');
}));
['dragleave', 'drop'].forEach((name) => dropZone.addEventListener(name, (event) => {
  event.preventDefault();
  dropZone.classList.remove('is-dragging');
}));
dropZone.addEventListener('drop', (event) => handleFile(event.dataTransfer.files[0]));
dropZone.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    dataFile.click();
  }
});

async function handleFile(file) {
  if (!file) return;
  if (!/\.(xlsx|xls)$/i.test(file.name)) {
    fileStatus.textContent = '엑셀 파일(.xlsx, .xls)만 올릴 수 있습니다.';
    fileStatus.classList.add('is-error');
    return;
  }
  fileStatus.classList.remove('is-error');
  fileStatus.textContent = `${file.name}을(를) 읽는 중입니다...`;
  graphOutput.innerHTML = '';
  try {
    const rows = readExcel(await file.arrayBuffer());
    currentRows = rows;
    currentFileName = file.name;
    const inferredColumns = inferGraphColumns(rows);
    selectedXColumn = inferredColumns.xColumn;
    selectedYColumn = inferredColumns.yColumn;
    renderAxisPicker(rows[0]);
    axisSection.hidden = false;
    graphOutput.appendChild(makeChart(rows, file.name, graphType.value, selectedXColumn, selectedYColumn));
    renderReliabilityCheck(rows);
    fileStatus.textContent = `${file.name}에서 도표를 만들었습니다.`;
  } catch (error) {
    fileStatus.classList.add('is-error');
    fileStatus.textContent = '파일을 읽지 못했습니다.';
    graphOutput.innerHTML = `<p class="graph-error">${error.message}<br>첫 번째 행에는 열 제목을 넣고, 두 번째 행부터 실험 결과를 입력해 주세요.</p>`;
  }
}

const reliabilityPanel = document.querySelector('#reliability-panel');
const reliabilitySummary = document.querySelector('#reliability-summary');
const reliabilityTableBody = document.querySelector('#reliability-table-body');

function renderReliabilityCheck(rows = currentRows, options = {}) {
  const panel = options.panel || reliabilityPanel;
  const summary = options.summary || reliabilitySummary;
  const tableBody = options.tableBody || reliabilityTableBody;
  const xColumn = Number.isInteger(options.xColumn) ? options.xColumn : selectedXColumn;
  const yColumn = Number.isInteger(options.yColumn) ? options.yColumn : selectedYColumn;
  if (!rows || rows.length < 2 || !panel) {
    if (panel) panel.hidden = true;
    return;
  }
  const groups = new Map();
  let invalidCount = 0;
  let validCount = 0;
  rows.slice(1).forEach((row, index) => {
    const condition = String(row[xColumn] ?? '').trim() || '(조건 없음)';
    const raw = String(row[yColumn] ?? '').replaceAll(',', '').trim();
    const value = raw === '' ? NaN : Number(raw);
    if (!Number.isFinite(value)) {
      invalidCount += 1;
      return;
    }
    validCount += 1;
    if (!groups.has(condition)) groups.set(condition, []);
    groups.get(condition).push({ value, rowNumber: index + 2 });
  });

  const smallGroups = [...groups.values()].filter((values) => values.length < 3).length;
  const outlierTotal = [...groups.values()].reduce((sum, values) => sum + findOutlierCandidates(values).length, 0);
  const notices = [];
  if (invalidCount) notices.push('<div class="reliability-alert"><strong>' + invalidCount + '개 행에서 숫자를 읽지 못했어요.</strong><span>빈칸이나 문자가 있는지 확인해 주세요. 이 행은 계산에서 빠졌어요.</span></div>');
  if (smallGroups) notices.push('<div class="reliability-alert"><strong>' + smallGroups + '개 조건에서 측정 횟수가 3번보다 적어요.</strong><span>측정 횟수가 적으면 결과가 계속 비슷하게 나오는지 판단하기 어려워요. 가능하면 더 반복해 보세요.</span></div>');
  if (outlierTotal) notices.push('<div class="reliability-alert is-neutral"><strong>다른 결과와 차이가 큰 값 ' + outlierTotal + '개가 있어요.</strong><span>측정·기록을 확인해 보세요. 이 값이 잘못됐다는 뜻은 아니며, 자동으로 빼지 않았어요.</span></div>');
  if (!notices.length) notices.push('<div class="reliability-alert is-positive"><strong>숫자가 비어 있거나 반복이 적은 조건은 발견되지 않았어요.</strong><span>그래도 실험이 정확하다고 확정되는 것은 아니니, 그래프와 실험 기록도 함께 확인하세요.</span></div>');
  summary.innerHTML = '<div class="reliability-counts"><span>입력 행 <strong>' + (rows.length - 1) + '</strong></span><span>숫자로 읽은 결과 <strong>' + validCount + '</strong></span><span>조건 수 <strong>' + groups.size + '</strong></span></div><div class="reliability-alerts">' + notices.join('') + '</div>';

  const entries = [...groups.entries()];
  tableBody.innerHTML = entries.slice(0, 100).map(([condition, records]) => {
    const values = records.map((record) => record.value);
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    const sd = values.length > 1
      ? Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (values.length - 1))
      : null;
    const cv = sd === null ? '반복 1회' : mean !== 0 ? (sd / Math.abs(mean) * 100).toFixed(1) + '%' : '평균 0이라 계산 불가';
    let interval = '1회만 측정해 계산할 수 없음';
    if (sd !== null) {
      const margin = studentTCritical95(values.length - 1) * sd / Math.sqrt(values.length);
      interval = (mean - margin).toFixed(2) + ' ~ ' + (mean + margin).toFixed(2);
    }
    const outliers = findOutlierCandidates(records);
    const outlierLabel = outliers.length
      ? outliers.length + '개 (행 ' + outliers.map((record) => record.rowNumber).join(', ') + ')'
      : values.length >= 4 ? '확인할 값 없음' : '반복이 적어 확인 어려움';
    return '<tr><th scope="row">' + escHtml(condition) + '</th><td>' + values.length + '</td><td>' + mean.toFixed(2) + '</td><td>' + (sd === null ? '1회라 계산 불가' : sd.toFixed(2)) + '</td><td>' + cv + '</td><td>' + interval + '</td><td>' + outlierLabel + '</td></tr>';
  }).join('');
  if (entries.length > 100) {
    tableBody.insertAdjacentHTML('beforeend', '<tr><td colspan="7">조건이 많아 처음 100개만 표시합니다. (' + entries.length + '개 조건 중)</td></tr>');
  }
  panel.hidden = false;
}

function findOutlierCandidates(records) {
  if (records.length < 4) return [];
  const sorted = records.slice().sort((a, b) => a.value - b.value);
  const q1 = quantile(sorted.map((item) => item.value), 0.25);
  const q3 = quantile(sorted.map((item) => item.value), 0.75);
  const fence = 1.5 * (q3 - q1);
  return records.filter((record) => record.value < q1 - fence || record.value > q3 + fence);
}

function quantile(sortedValues, probability) {
  const position = (sortedValues.length - 1) * probability;
  const lower = Math.floor(position);
  const fraction = position - lower;
  return sortedValues[lower] + (sortedValues[Math.min(lower + 1, sortedValues.length - 1)] - sortedValues[lower]) * fraction;
}

function studentTCritical95(degreesOfFreedom) {
  const criticalValues = [0, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228, 2.201, 2.179, 2.160, 2.145, 2.131, 2.120, 2.110, 2.101, 2.093, 2.086, 2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045, 2.042];
  return criticalValues[degreesOfFreedom] || 1.96;
}
function readExcel(buffer) {
  if (!window.XLSX) throw new Error('엑셀 읽기 모듈을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.');
  const workbook = XLSX.read(buffer, { type: 'array' });
  const candidates = workbook.SheetNames.map((name) => {
    const sheet = workbook.Sheets[name];
    if (!sheet || !sheet['!ref']) return null;
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '', blankrows: false })
      .filter((row) => row.some((value) => String(value ?? '').trim() !== ''));
    if (rows.length < 2 || Math.max(...rows.map((row) => row.length)) < 2) return null;
    const data = rows.slice(1).flat().map((value) => String(value ?? '').replaceAll(',', '').trim());
    const numericCount = data.filter((value) => value !== '' && Number.isFinite(Number(value))).length;
    const headerCount = rows[0].filter((value) => String(value ?? '').trim() !== '').length;
    return { rows, score: Math.min(rows.length, 1000) + numericCount * 2 + headerCount * 4 };
  }).filter(Boolean);
  if (!candidates.length) throw new Error('실험 데이터가 들어 있는 시트를 찾지 못했습니다. 엑셀에 열 제목과 측정값이 있는지 확인해 주세요.');
  return candidates.sort((a, b) => b.score - a.score)[0].rows;
}

function inferGraphColumns(rows) {
  const headers = rows[0] || [];
  const data = rows.slice(1);
  const metricHeader = /결과|길이|높이|생장|성장|잎|꽃|수확|무게|질량|크기|직경|빈도|수량|개수|측정|value|result|length|height|weight|count|measurement|yield|growth/i;
  const conditionHeader = /조건|처리|그룹|분류|구분|농도|반복|회수|차수|일차|시간|날짜|category|treatment|group|condition|trial|replicate|time|day/i;
  const metrics = headers.map((header, index) => {
    const values = data.map((row) => String(row[index] ?? '').trim()).filter(Boolean);
    const numeric = values.filter((value) => Number.isFinite(Number(value.replaceAll(',', ''))));
    const uniqueCount = new Set(values).size;
    return { index, values, numericCount: numeric.length, uniqueCount, header: String(header ?? '') };
  });
  const numericColumns = metrics.filter((item) => item.numericCount > 0);
  const bestY = numericColumns.sort((a, b) => {
    const score = (item) => (metricHeader.test(item.header) ? 100 : 0)
      + item.numericCount / Math.max(1, item.values.length) * 10
      + Math.log2(item.uniqueCount + 1);
    return score(b) - score(a);
  })[0];
  const bestCategory = metrics.filter((item) => item.values.length && item.numericCount < item.values.length)
    .sort((a, b) => {
      const score = (item) => (conditionHeader.test(item.header) ? 100 : 0)
        + (item.values.length - item.numericCount) / Math.max(1, item.values.length) * 10
        + Math.log2(item.uniqueCount + 1);
      return score(b) - score(a);
    })[0];
  return { xColumn: bestCategory?.index ?? 0, yColumn: bestY?.index ?? (headers.length > 1 ? 1 : 0) };
}

function readExcelWorkbook(buffer) {
  if (!window.XLSX) throw new Error('엑셀 읽기 모듈을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.');
  return XLSX.read(buffer, { type: 'array' });
}

function makeChart(rows, fileName, chartType = 'line', xColumn = 0, yColumn = 1) {
  if (rows.length < 2 || rows[0].length < 2) throw new Error('도표로 만들 데이터가 부족합니다.');
  const headers = rows[0];
  const xValues = rows.slice(1).map((row, index) => String(row[xColumn] ?? index + 1));
  const series = [];
  for (const col of [yColumn]) {
    const values = rows.slice(1).map((row) => {
      const value = String(row[col] ?? '').replaceAll(',', '').trim();
      return value === '' || Number.isNaN(Number(value)) ? null : Number(value);
    });
    if (values.some((value) => value !== null)) series.push({ name: headers[col] || `결과 ${col}`, values });
  }
  if (!series.length) throw new Error('숫자로 인식할 수 있는 실험 결과 열이 없습니다.');
  if (chartType === 'histogram') return makeValueHistogram(series[0], fileName);
  if (chartType === 'frequency-polygon') return makeFrequencyPolygon(xValues, series[0], fileName, headers[xColumn]);
  if (chartType === 'pie') return makePieChart(xValues, series[0], fileName);

  const verticalLabels = xValues.some((value) => String(value).length > 7) || xValues.length > 10;
  const width = 860, height = verticalLabels ? 470 : 390, left = 55, right = 18, top = 30, bottom = verticalLabels ? 130 : 55;
  const allValues = series.flatMap((item) => item.values.filter((value) => value !== null));
  const max = Math.max(...allValues), yMax = max === 0 ? 1 : Math.ceil(max / 5) * 5;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const x = (index) => left + (index * plotWidth) / Math.max(1, xValues.length - 1);
  const y = (value) => top + plotHeight - (value / yMax) * plotHeight;
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(fileName)} 실험 결과 도표">`;
  for (let i = 0; i <= 5; i += 1) {
    const value = (yMax * i) / 5, yPosition = y(value);
    svg += `<line x1="${left}" x2="${width - right}" y1="${yPosition}" y2="${yPosition}" stroke="#e5e8f1"/><text x="${left - 8}" y="${yPosition + 4}" text-anchor="end" font-size="11" fill="#70758c">${Number(value.toFixed(2))}</text>`;
  }
  svg += `<text x="${left + plotWidth / 2}" y="${height - 2}" text-anchor="middle" font-size="12" fill="#4b5563">${esc(headers[xColumn] || '실험 조건')}</text>`;
  svg += `<text x="16" y="${top + plotHeight / 2}" text-anchor="middle" font-size="12" fill="#4b5563" transform="rotate(-90 16 ${top + plotHeight / 2})">${esc(series.length === 1 ? series[0].name : '실험 결과')}</text>`;
  xValues.forEach((value, index) => {
    const labelX = x(index);
    const labelY = height - (verticalLabels ? bottom - 15 : 18);
    const rotation = verticalLabels ? ` transform="rotate(90 ${labelX} ${labelY})" text-anchor="start"` : ' text-anchor="middle"';
    svg += `<text x="${labelX}" y="${labelY}"${rotation} font-size="10" fill="#70758c">${esc(value)}</text>`;
  });
  series.forEach((item, seriesIndex) => {
    const color = graphColors[seriesIndex % graphColors.length];
    let previous = null;
    item.values.forEach((value, index) => {
      if (value === null) { previous = null; return; }
      if (chartType === 'bar') {
        const groupWidth = plotWidth / xValues.length;
        const barWidth = Math.min(34, (groupWidth / series.length) * .68);
        const barX = left + index * groupWidth + (seriesIndex + .5) * (groupWidth / series.length) - barWidth / 2;
        const barY = y(value);
        svg += `<rect x="${barX}" y="${barY}" width="${barWidth}" height="${y(0) - barY}" rx="3" fill="${color}" opacity=".9"/>`;
      } else {
        if (previous !== null) svg += `<line x1="${x(previous)}" y1="${y(item.values[previous])}" x2="${x(index)}" y2="${y(value)}" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>`;
        svg += `<circle cx="${x(index)}" cy="${y(value)}" r="3" fill="${color}"/>`;
      }
      previous = index;
    });
  });
  svg += '</svg>';
  const wrapper = document.createElement('div');
  wrapper.innerHTML = svg + `<div class="legend">${series.map((item, index) => `<span><i class="dot" style="background:${graphColors[index % graphColors.length]}"></i>${esc(item.name)}</span>`).join('')}</div>`;
  return wrapper;
}

function makeFrequencyTable(xValues, headers, series) {
  const table = document.createElement('div');
  const head = [headers[0] || '항목', ...series.map((item) => item.name)];
  const rows = xValues.map((xValue, rowIndex) => [xValue, ...series.map((item) => item.values[rowIndex] ?? '')]);
  table.className = 'frequency-table-wrap';
  table.innerHTML = `<table class="frequency-table"><caption>도수분포표</caption><thead><tr>${head.map((item) => `<th>${escHtml(item)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((item) => `<td>${escHtml(item)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return table;
}

function makeHistogram(series, fileName) {
  const values = series.values.filter((value) => value !== null);
  if (values.length < 2) throw new Error('히스토그램을 만들려면 숫자 결과가 2개 이상 필요합니다.');
  const min = Math.min(...values), max = Math.max(...values);
  const binCount = Math.max(8, Math.min(20, Math.ceil(Math.sqrt(values.length) * 1.5)));
  const range = max - min || 1;
  const binWidth = range / binCount;
  const frequencies = Array(binCount).fill(0);
  values.forEach((value) => {
    const index = Math.min(binCount - 1, Math.floor((value - min) / binWidth));
    frequencies[index] += 1;
  });
  const width = 860, height = 430, left = 60, right = 20, top = 30, bottom = 70;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maxFrequency = Math.max(...frequencies, 1);
  const barWidth = plotWidth / binCount;
  const y = (value) => top + plotHeight - (value / maxFrequency) * plotHeight;
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(fileName)} 히스토그램">`;
  for (let i = 0; i <= maxFrequency; i += 1) {
    const yPosition = y(i);
    svg += `<line x1="${left}" x2="${width - right}" y1="${yPosition}" y2="${yPosition}" stroke="#e5e8f1"/><text x="${left - 8}" y="${yPosition + 4}" text-anchor="end" font-size="11" fill="#70758c">${i}</text>`;
  }
  frequencies.forEach((frequency, index) => {
    const xPosition = left + index * barWidth;
    const start = min + index * binWidth;
    const end = index === binCount - 1 ? max : start + binWidth;
    svg += `<rect x="${xPosition}" y="${y(frequency)}" width="${barWidth}" height="${y(0) - y(frequency)}" fill="#7357e8" opacity=".85" stroke="white"/>`;
    svg += `<text x="${xPosition + barWidth / 2}" y="${height - 25}" text-anchor="middle" font-size="10" fill="#70758c">${escHtml(start.toFixed(1))}–${escHtml(end.toFixed(1))}</text>`;
  });
  svg += `<text x="${left + plotWidth / 2}" y="${height - 5}" text-anchor="middle" font-size="11" fill="#70758c">${escHtml(series.name || '결과값')}</text></svg>`;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = svg;
  return wrapper;
}

function makeFrequencyPolygon(labels, series, fileName, xAxisLabel) {
  const values = series.values.map((value) => value ?? 0);
  const width = 860, height = 540, left = 55, right = 18, top = 30, bottom = 170;
  const max = Math.max(...values, 1);
  const yMax = max === 0 ? 1 : Math.ceil(max / 5) * 5;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const pointCount = values.length + 2;
  const x = (index) => left + (index * plotWidth) / Math.max(1, pointCount - 1);
  const y = (value) => top + plotHeight - (value / yMax) * plotHeight;
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(fileName)} 도수분포 다각형">`;
  for (let i = 0; i <= 5; i += 1) {
    const value = (yMax * i) / 5, yPosition = y(value);
    svg += `<line x1="${left}" x2="${width - right}" y1="${yPosition}" y2="${yPosition}" stroke="#e5e8f1"/><text x="${left - 8}" y="${yPosition + 4}" text-anchor="end" font-size="11" fill="#70758c">${Number(value.toFixed(2))}</text>`;
  }
  const polygonValues = [0, ...values, 0];
  for (let index = 1; index < polygonValues.length; index += 1) {
    svg += `<line x1="${x(index - 1)}" y1="${y(polygonValues[index - 1])}" x2="${x(index)}" y2="${y(polygonValues[index])}" stroke="#7357e8" stroke-width="3" stroke-linecap="round"/>`;
  }
  values.forEach((value, index) => {
    const pointIndex = index + 1;
    svg += `<circle cx="${x(pointIndex)}" cy="${y(value)}" r="5" fill="#7357e8" stroke="white" stroke-width="2"/>`;
    const labelX = x(pointIndex), labelY = height - bottom + 15;
    svg += `<text x="${labelX}" y="${labelY}" transform="rotate(90 ${labelX} ${labelY})" text-anchor="start" font-size="10" fill="#70758c">${escHtml(labels[index])}</text>`;
  });
  svg += `<text x="${left + plotWidth / 2}" y="${height - 5}" text-anchor="middle" font-size="11" fill="#4b5563">${escHtml(xAxisLabel || '실험 조건')}</text>`;
  svg += `<text x="16" y="${top + plotHeight / 2}" text-anchor="middle" font-size="11" fill="#4b5563" transform="rotate(-90 16 ${top + plotHeight / 2})">도수</text></svg>`;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = svg;
  return wrapper;
}

function makeValueHistogram(series, fileName) {
  const values = series.values.filter((value) => value !== null);
  if (values.length < 2) throw new Error('히스토그램을 만들려면 숫자 결과가 2개 이상 필요합니다.');
  const counts = new Map();
  values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
  const resultValues = [...counts.keys()].sort((a, b) => a - b);
  const frequencies = resultValues.map((value) => counts.get(value));
  const width = 860, height = 430, left = 65, right = 20, top = 30, bottom = 70;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maxFrequency = Math.max(...frequencies, 1);
  const barWidth = plotWidth / resultValues.length;
  const y = (value) => top + plotHeight - (value / maxFrequency) * plotHeight;
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(fileName)} 실험 결과 히스토그램">`;
  for (let i = 0; i <= maxFrequency; i += 1) {
    const yPosition = y(i);
    svg += `<line x1="${left}" x2="${width - right}" y1="${yPosition}" y2="${yPosition}" stroke="#e5e8f1"/><text x="${left - 8}" y="${yPosition + 4}" text-anchor="end" font-size="11" fill="#70758c">${i}</text>`;
  }
  resultValues.forEach((value, index) => {
    const xPosition = left + index * barWidth;
    svg += `<rect x="${xPosition}" y="${y(frequencies[index])}" width="${barWidth}" height="${y(0) - y(frequencies[index])}" fill="#7357e8" opacity=".85" stroke="white"/>`;
    svg += `<text x="${xPosition + barWidth / 2}" y="${height - 25}" text-anchor="middle" font-size="10" fill="#70758c">${escHtml(value)}</text>`;
  });
  svg += `<text x="${left + plotWidth / 2}" y="${height - 5}" text-anchor="middle" font-size="12" fill="#4b5563">실험 결과값</text>`;
  svg += `<text x="16" y="${top + plotHeight / 2}" text-anchor="middle" font-size="12" fill="#4b5563" transform="rotate(-90 16 ${top + plotHeight / 2})">도수</text></svg>`;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = svg;
  return wrapper;
}

function makePieChart(labels, series, fileName) {
  const values = series.values.map((value) => Math.max(0, value || 0));
  const total = values.reduce((sum, value) => sum + value, 0);
  if (total <= 0) throw new Error('원그래프를 만들려면 0보다 큰 도수 값이 필요합니다.');
  const width = 860, height = 430, centerX = 285, centerY = 205, radius = 145;
  let currentAngle = -Math.PI / 2;
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(fileName)} 원그래프">`;
  values.forEach((value, index) => {
    if (!value) return;
    const angle = (value / total) * Math.PI * 2;
    const endAngle = currentAngle + angle;
    const start = polarPoint(centerX, centerY, radius, currentAngle);
    const end = polarPoint(centerX, centerY, radius, endAngle);
    const largeArc = angle > Math.PI ? 1 : 0;
    const color = graphColors[index % graphColors.length];
    const path = values.filter((item) => item > 0).length === 1
      ? `<circle cx="${centerX}" cy="${centerY}" r="${radius}" fill="${color}"/>`
      : `<path d="M ${centerX} ${centerY} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z" fill="${color}" stroke="white" stroke-width="2"/>`;
    svg += path;
    currentAngle = endAngle;
  });
  svg += '</svg>';
  const wrapper = document.createElement('div');
  wrapper.innerHTML = svg + `<div class="legend pie-legend">${labels.map((label, index) => `<span><i class="dot" style="background:${graphColors[index % graphColors.length]}"></i>${escHtml(label)} (${((values[index] / total) * 100).toFixed(1)}%)</span>`).join('')}</div>`;
  return wrapper;
}

function polarPoint(cx, cy, radius, angle) {
  return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
}

function escHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
