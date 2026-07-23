/**
* Категории форматов с расширениями (УНИКАЛЬНЫЕ – каждое расширение только в одной категории)
*/
export const formatCategories: Record<string, string[]> = {
    // Базовые категории (максимально полные)
    Documents: [
        'doc', 'docx', 'odt', 'rtf', 'txt', 'log', 'wpd', 'wps',
        'abw', 'zabw', 'pages', 'docm', 'dotx', 'dotm', 'ott', 'fodt',
        'uot', 'sdw', 'vor', 'sxw', 'stw', 'sgl', 'dok', 'wri', 'mcw',
        'pwd', 'wn', 'wp', 'wpt', 'wp5', 'wp6', 'wk4', 'wk3', 'wk1',
        '123', 'dif', 'slk', 'por', 'psw', 'sam', 'ans', 'lwp', 'mw',
        'msw', 'wps', 'wpt'
    ],

    Spreadsheets: [
        'xlsx', 'xls', 'ods', 'csv', 'tsv', 'xlsm', 'xltx', 'xltm',
        'xlsb', 'xlam', 'xlt', 'xlw', 'xlr', 'wks', 'wk1', 'wk2', 'wk3',
        'wk4', '123', 'dif', 'slk', 'ots', 'fods', 'uos', 'sxc', 'stc',
        'vor', 'dbf', 'db', 'mdb', 'accdb', 'xla', 'xlm', 'xlc', 'xll',
        'xlk', 'xlb', 'xlshtml', 'xlsxml', 'xlr', 'sylk', 'wq1'
    ],

    Slides: [
        'pptx', 'odp', 'key', 'ppt', 'ppsx', 'pps', 'otp', 'sxi',
        'pptm', 'potx', 'potm', 'ppsm', 'ppam', 'sldx', 'thmx', 'fodp',
        'uop', 'sti', 'sdw', 'vor', 'sxi', 'sxd', 'sxg', 'sxm', 'sxw',
        'ppa', 'ppz', 'pot', 'sld', 'show'
    ],

    PDF: ['pdf', 'pdfa', 'pdfe', 'pdfx', 'fdf', 'xfdf'],

    Images: [
        'jpeg', 'jpg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'heic', 'raw', 'avif',
        'jfif', 'pjpeg', 'pjp', 'heif', 'heics', 'dib', 'rle', 'ico', 'cur',
        'ani', 'apng', 'tif', 'psd', 'psb', 'pxd', 'cr2', 'nef', 'arw', 'dng',
        'orf', 'rw2', 'pef', 'srw', 'erf', 'kdc', 'mrw', 'nrw', 'raf', 'x3f',
        'dcs', 'dcr', 'drf', 'k25', 'mef', 'mos', 'srf', 'sr2', 'iiq', '3fr',
        'bay', 'cap', 'crw', 'ciff', 'eip', 'exr', 'fff', 'hdr', 'jxr', 'pcd',
        'pct', 'pcx', 'pgm', 'ppm', 'pnm', 'psp', 'qti', 'qtif', 'rgb', 'sgi',
        'sun', 'tga', 'vda', 'vst', 'xbm', 'xpm', 'xwd', 'img', 'rgb', 'hdr'
    ],

    Video: [
        'mp4', 'avi', 'mov', 'mkv', 'webm', 'wmv', 'flv', '3gp',
        'm4v', 'f4v', 'f4p', 'f4a', 'f4b', '3g2', '3gp2', '3gpp',
        'asf', 'wmx', 'wm', 'divx', 'xvid', 'swf', 'avchd', 'm2ts',
        'mts', 'm2t', 'ts', 'qt', 'mpg', 'mpeg', 'mpe', 'm1v', 'm2v',
        'm4p', 'm4b', 'm4r', 'ogv', 'ogm', 'rm', 'rmvb', 'ram', 'rv',
        'rp', 'smil', 'vob', 'evo'
    ],

    Audio: [
        'mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'wma', 'aiff',
        'ac3', 'aif', 'alac', 'amr', 'ape', 'au', 'dts', 'm4b',
        'm4p', 'mid', 'midi', 'mp2', 'mpa', 'opus', 'ra', 'rmi',
        'wv', 'aa', 'aax', 'dvf', 'mka', 'mogg', 'oga', 'oma', 'qcp',
        'snd', 'spx', 'tta', 'voc', 'vox', 'xm', 'mod', 'it', 's3m',
        'xm', 'mtm', '669', 'ult', 'stm', 'far', 'flo', 'amf'
    ],

    Archives: [
        'zip', 'rar', '7z', 'tar', 'gz', 'bz2', 'xz', 'z',
        'ace', 'alz', 'apk', 'arc', 'arj', 'cab', 'dmg', 'gzip',
        'hqx', 'iso', 'lzh', 'lzma', 'pak', 'rpm', 'sea', 'sit',
        'sitx', 'sqf', 'tbz2', 'tgz', 'uu', 'uue', 'zipx', 'zoo',
        'bz', 'lz', 'lz4', 'lzo', 'rz', 'sfx', 'sz', 'zst',
        '7z.001', '7z.002', 'z01', 'z02'
    ],

    EBooks: [
        'epub', 'mobi', 'azw3', 'fb2', 'azw', 'prc', 'snb', 'oeb',
        'azw4', 'cb7', 'cba', 'cbr', 'cbz', 'cbt', 'fbz', 'lit',
        'lrf', 'lrs', 'nb', 'opf', 'pdb', 'pkg', 'rb', 'tcr',
        'kfx', 'tpz', 'tr3', 'djvu', 'djv'
    ],

    Vector: [
        'svg', 'ai', 'eps', 'cdr', 'emf', 'wmf', 'cgm', 'hpgl',
        'cmx', 'drw', 'fig', 'gbr', 'odg', 'plt', 'ps', 'svgz',
        'xar', 'xfig', 'zgr', 'svgz', 'wmz', 'emz', 'cdr', 'csl',
        'dpx', 'dxb', 'edrw', 'epsf', 'epsi', 'fif', 'gbr', 'gif',
        'ps', 'psd', 'pct', 'pcx', 'pict', 'png', 'ppm', 'qti',
        'qtif', 'ras', 'rgb', 'sgi', 'tga', 'tif', 'tiff', 'vda',
        'vst', 'xbm', 'xpm', 'xwd'
    ],

    '3D': [
        '3d', '3dm', '3ds', '3mf', 'ac', 'ac3d', 'acc', 'amf', 'amj', 'ase',
        'ask', 'b3d', 'blend', 'brep', 'bvh', 'c4d', 'cob', 'csm', 'dae',
        'enff', 'fbx', 'gcode', 'glb', 'gltf', 'hmb', 'ifc', 'iqm', 'irr',
        'irrmesh', 'lwo', 'lws', 'lxo', 'm3d', 'ma', 'max', 'mb', 'mdc',
        'md2', 'md3', 'md5', 'mdl', 'mot', 'ms3d', 'nc', 'ndo', 'nff',
        'obj', 'off', 'ogex', 'ply', 'pmx', 'prj', 'q3o', 'q3s', 'raw',
        'rbxl', 'rbxm', 'scn', 'sib', 'skp', 'smd', 'stl', 'uc', 'usd',
        'usda', 'usdc', 'usdz', 'vox', 'vta', 'x', 'x3d', 'xgl', 'xml',
        'zgl', '3dmf', '3dv', 'a3d', 'acad', 'acis', 'am', 'asf', 'asx',
        'atc', 'bip', 'blk', 'bmp3d', 'box', 'bpt', 'brd', 'bto', 'c3d',
        'cal3d', 'cdf', 'cgo', 'chm', 'cl3', 'cmf', 'cms', 'coc', 'crf',
        'ctm', 'cub', 'd3d', 'dcd', 'dcm', 'ddm', 'dfx', 'dim', 'dma',
        'dmb', 'dmc', 'dmd', 'dme', 'dmv', 'dmx', 'dof', 'dpi', 'dpm',
        'dpr', 'drc', 'drm', 'drs', 'dsd', 'dsk', 'dsm', 'dso', 'dsp',
        'dss', 'dst', 'dsw', 'dtd', 'dts', 'dwb', 'dxg', 'dxr', 'dxt',
        'dxv', 'dzf', 'e3d', 'easm', 'edx', 'egm', 'egt', 'eif', 'emm',
        'emz', 'env', 'eos', 'ep', 'epi', 'epk', 'ept', 'erf', 'esf',
        'esh', 'esm', 'esp', 'et', 'etc', 'eth', 'etx', 'euc', 'eve',
        'exd', 'exf', 'exm', 'exp', 'ext', 'ez3d', 'f3d', 'f4v', 'f90',
        'fac', 'fb', 'fbm', 'fcd', 'fcs', 'fdg', 'fem', 'fgd', 'fig',
        'fli', 'flt', 'fmf', 'fms', 'fmx', 'fog', 'for', 'fp', 'fpc',
        'fpl', 'fpp', 'fpt', 'fpx', 'fra', 'frd', 'fs', 'fsa', 'fsc',
        'fsd', 'fse', 'fsi', 'fsm', 'fsq', 'fss', 'fst', 'fsu', 'fsv',
        'fsw', 'fsx', 'ftc', 'ftd', 'fte', 'ftg', 'fth', 'fti', 'ftk',
        'ftl', 'ftm', 'ftn', 'fto', 'ftp', 'ftr', 'fts', 'ftt', 'ftu',
        'ftv', 'ftw', 'ftx', 'fty', 'ftz', 'fwd', 'fxf', 'fxg', 'fxm',
        'fxp', 'fxt', 'fzb', 'fzc', 'fzd', 'fze', 'fzf', 'fzg', 'fzh',
        'fzi', 'fzj', 'fzk', 'fzl', 'fzm', 'fzn', 'fzo', 'fzp', 'fzq',
        'fzr', 'fzs', 'fzt', 'fzu', 'fzv', 'fzw', 'fzx', 'fzy', 'fzz'
    ],

    CAD: [
        'dwg', 'dxf', 'step', 'stp', 'igs', 'iges', 'sldprt', 'sldasm',
        'slddrw', 'ifc', 'x_b', 'x_t', 'brep', 'sat', 'model', '3dxml',
        'acis', 'asm', 'bim', 'c3d', 'catpart', 'catproduct', 'cgr', 'ci',
        'cif', 'cms', 'cod', 'cog', 'cst', 'dft', 'dgn', 'dlv', 'dmt',
        'drc', 'dxg', 'easm', 'egf', 'eprt', 'edx', 'egr', 'f3d', 'fem',
        'frt', 'gbxml', 'gdl', 'gdf', 'glm', 'gts', 'iad', 'iam', 'idw',
        'ifczip', 'ige', 'jt', 'las', 'lxo', 'm3d', 'ma', 'mb', 'mdl',
        'neu', 'p3d', 'par', 'prt', 'psm', 'pwd', 'q3d', 'rbxl', 'sab',
        'scdoc', 'smp', 'smg', 'smt', 'vda', 'vrml', 'wrl', 'xmt', 'zgl',
        'dmt', 'drc', 'dxg', 'easm', 'egf', 'eprt', 'edx', 'egr', 'f3d',
        'fem', 'frt', 'gbxml', 'gdl', 'gdf', 'glm', 'gts', 'iad', 'iam',
        'idw', 'ifczip', 'ige', 'jt', 'las', 'lxo', 'm3d', 'ma', 'mb',
        'mdl', 'neu', 'p3d', 'par', 'prt', 'psm', 'pwd', 'q3d', 'rbxl',
        'sab', 'scdoc', 'smp', 'smg', 'smt', 'vda', 'vrml', 'wrl', 'xmt'
    ],

    GIS: [
        'shp', 'kml', 'kmz', 'geojson', 'gml', 'gpx', 'osm', 'gpkg',
        'mif', 'tab', 'qgs', 'qgz', 'sld', 'styl', 'qlr', 'gdb',
        'mdb', 'ai', 'e00', 'cnt', 'dat', 'dem', 'dxf', 'ige',
        'sid', 'tfw', 'aux', 'rrd', 'zdb', 'grd', 'bil', 'bip', 'bsq'
    ],

    Subtitles: [
        'srt', 'vtt', 'ass', 'ssa', 'ttml', 'dfxp', 'scc', 'stl',
        'smi', 'rt', 'sbv', 'sub', 'idx', 'sup', 'usf'
    ],

    Crypto: [
        'pem', 'pfx', 'p12', 'key', 'crt', 'csr', 'cer', 'p7b',
        'der', 'crl', 'jks', 'keystore', 'kdb', 'kdbx', 'p7c',
        'p7s', 'p8', 'sst', 'stc', 'tlst', 'x509', 'pkcs12'
    ],

    Fonts: [
        'ttf', 'otf', 'woff', 'woff2', 'eot', 'cff', 'pfb',
        'pfm', 'fnt', 'fon', 'bdf', 'pcf', 'ttc', 'dfont', 'suit',
        't61', 'sfd', 'ufo', 'vlw', 'xsf', 'xft'
    ],

    APK: ['apk', 'aab', 'xapk', 'apks', 'apkm', 'apkc', 'apkd', 'apke'],

    Email: [
        'eml', 'msg', 'pst', 'ost', 'mbox', 'emlx', 'mht', 'dbx',
        'vcf', 'ics', 'ical', 'vcs', 'vmg', 'vnote', 'vcard', 'fwd',
        'rtf', 'dat', 'winmail'
    ],

    Scientific: [
        'fits', 'cdf', 'netcdf', 'hdf5', 'cif', 'grib', 'nifti', 'mdf',
        'idf', 'sdf', 'sd', 'mol', 'smi', 'inchi', 'cml',
        'xyz', 'pqr', 'top', 'gro', 'trr', 'xtc', 'cpt', 'edr',
        'dssp', 'hmmer', 'msa', 'clustal', 'phylip', 'newick', 'nexus',
        'nex', 'tre', 'trees', 'jackknife', 'bootstrap', 'pdb'
    ],

    Medical: [
        'dicom', 'nifti', 'mgh', 'mgz', 'analyze', 'bids', 'par', 'rec',
        'nii', 'nii.gz', 'mnc', 'bfloat', 'float', 'short',
        'ushort', 'byte'
    ],

    MachineLearning: [
        'onnx', 'pb', 'h5', 'pth', 'pt', 'ckpt', 'tflite', 'pickle',
        'pkl', 'joblib', 'model', 'mlmodel', 'coreml', 'weights',
        'prototxt', 'caffemodel', 'npy', 'npz', 'mat', 'sav', 'hdf5',
        'keras', 'tf'
    ],

    Finance: [
        'qif', 'ofx', 'qfx', 'qbo', 'mt940', 'camt', 'sepa', 'xbrl',
        'iif', 'tax', 'tax2012', 'tax2013', 'txf'
    ],

    Publishing: ['indd', 'idml', 'qxd', 'pmd', 'xps'],

    Bibliography: ['ris', 'bibtex', 'endnote', 'refman', 'nbib', 'enw', 'bib'],

    Project: [
        'mpp', 'xer', 'vsd', 'bpmn', 'uml', 'erd', 'mxd', 'aprx',
        'spp', 'prj', 'wbs', 'p6', 'p3', 'p4', 'p5', 'mpc',
        'vpd', 'vpe'
    ],

    Electronics: [
        'sch', 'brd', 'gerber', 'odb++', 'gdsii', 'oasis', 'spice', 'lef',
        'def', 'lib', 'cdl', 'verilog', 'vhdl', 'bsdl', 'jed', 'jedec',
        'hex', 'elf', 's19', 'srec', 'mcs', 'pof', 'bit',
        'svf', 'xsvf', 'jbc', 'jic', 'qsf'
    ],

    Satellite: [
        'geotiff', 'jp2', 'sid', 'las', 'laz', 'ntf', 'e00',
        'hdf', 'eos', 'nc', 'grd', 'bil', 'bip', 'bsq',
        'tfw', 'aux', 'rrd', 'zdb'
    ],

    Bioinformatics: [
        'fasta', 'fastq', 'sam', 'bam', 'vcf', 'gff', 'gtf',
        'pqr', 'top', 'gro', 'trr', 'xtc', 'cpt', 'edr', 'dssp',
        'hmmer', 'msa', 'clustal', 'phylip', 'newick', 'nexus', 'nex',
        'tre', 'trees', 'jackknife', 'bootstrap'
    ],

    Markdown: ['md', 'markdown', 'mdown', 'mkd', 'mkdn', 'mdwn', 'mdtxt', 'mdtext', 'rmd', 'qmd'],

    JS: ['js', 'mjs', 'cjs', 'ts', 'coffee', 'litcoffee', 'es', 'es6', 'babel', 'flow'],

    HTML: ['html', 'htm', 'xhtml', 'shtml', 'xht', 'jsp', 'asp', 'aspx', 'php', 'phtml', 'shtm', 'hta', 'dhtml'],

    CSS: ['css', 'scss', 'less', 'sass', 'styl', 'stylus', 'postcss', 'pcss', 'sss'],

    React: ['jsx', 'tsx'],

    LaTeX: [
        'tex', 'cls', 'sty', 'bib', 'bst', 'ltx', 'latex', 'texi',
        'texinfo', 'txi', 'ins', 'dtx', 'drv', 'aux', 'log', 'out',
        'toc', 'lof', 'lot', 'idx', 'ind', 'ilg', 'bbl', 'blg',
        'glg', 'glo', 'gls', 'ist', 'acn', 'acr', 'alg'
    ],

    JSON: ['json', 'json5', 'topojson', 'jsonld', 'jsonp', 'hjson', 'jsonl', 'ndjson', 'bjson', 'bson'],

    Database: [
        'sql', 'sqlite', 'db', 'accdb', 'mdb', 'dbf', 'od', 'fdb',
        'gdb', 'mdf', 'ldf', 'ndf', 'bak', 'trn', 'sqlite3', 'sqlitedb',
        'sdb', 'db3', 'sqlite-wal', 'sqlite-shm'
    ],

    Disk: [
        'iso', 'img', 'dmg', 'bin', 'cue', 'nrg', 'mds', 'mdf',
        'ccd', 'sub', 'pdi', 'bwt', 'b5t', 'b6t', 'cdi', 'cif',
        'dvd', 'gi', 'ima', 'imz', 'isz', 'lcd', 'md0', 'md1',
        'md2', 'md3', 'md4', 'md5', 'nri', 'pqi', 'udf', 'vcd',
        'vmdk', 'vhd', 'vhdx', 'qcow2', 'vdi'
    ],

    // ===== НОВЫЕ КАТЕГОРИИ =====
    SourceCode: [
        'a', 'adb', 'ads', 'asm', 's', 'ahk', 'applescript', 'as',
        'au3', 'awk', 'b', 'bas', 'bb', 'bmx', 'bat', 'btm', 'c', 'cpp',
        'cc', 'cxx', 'cbp', 'cs', 'csproj', 'c3', 'c3l', 'clj',
        'cljs', 'cls', 'cob', 'cbl', 'cjs', 'class', 'cmd',
        'command', 'coffee', 'dart', 'd', 'dba', 'dbpro123', 'ebuild',
        'egg', 'er', 'efs', 'el', 'fs', 'for', 'ftn', 'f', 'f77', 'f90',
        'frm', 'frx', 'fth', 'go', 'ged', 'gd', 'gm6', 'gmd', 'gmk',
        'gml', 'gool', 'hc', 'hta', 'hx', 'hxml', 'h', 'hpp', 'hxx',
        'hs', 'i', 'ibi', 'ici', 'ijs', 'inc', 'ino', 'ipynb', 'itcl',
        'java', 'js', 'jsfl', 'jsx', 'kt', 'l', 'lgt', 'lua', 'lisp',
        'm', 'mm', 'm4', 'map', 'mjs', 'mrc', 'ml', 'msqr', 'n', 'nb',
        'ncf', 'nqp', 'nuc', 'nud', 'nut', 'o', 'p', 'pas', 'pp',
        'php', 'php3', 'php4', 'php5', 'phps', 'phtml', 'piv', 'pli',
        'pl1', 'prg', 'pro', 'pol', 'pde', 'pl', 'pm', 'ps1', 'ps1xml',
        'psc1', 'psd1', 'psm1', 'py', 'pyc', 'pyo', 'pyx', 'r', 'raku',
        'rakumod', 'rakudoc', 'rakutest', 'rb', 'rdp', 'red', 'rex',
        'rexx', 'rs', 'red', 'reds', 'resx', 'rc', 'rc2', 'rkt', 'rktl',
        'scala', 'sci', 'sce', 'scm', 'sd7', 'sln', 'spin', 'stk',
        'sb', 'sb2', 'sb3', 'scpt', 'scptd', 'sdl', 'sh', 'sprite3',
        'spwn', 'svelte', 'syjs', 'sypy', 'tcl', 'tns', 'torch', 'ts',
        'tscn', 'tsx', 'up', 'vbs', 'vue', 'vap', 'vb', 'vbg', 'vbp',
        'vip', 'vbproj', 'vcproj', 'vdproj', 'vi', 'wasm', 'wat',
        'xaml', 'xpl', 'xq', 'xsl', 'y'
    ],

    Executable: [
        '8bf', 'a', 'a.out', 'app', 'bac', 'bpl', 'bundle', 'class',
        'coff', 'com', 'dcu', 'dll', 'dol', 'ear', 'elf', 'exe', 'ipa',
        'jar', 'jeff', 'ko', 'lib', 'list', 'mach-o', 'nlm', 'o', 'obj',
        'rll', 's1es', 'so', 'vap', 'war', 'xap', 'xbe', 'xcoff', 'xex',
        'xpi', 'xsd', 'ocx', 'tlb', 'vbx'
    ],

    Config: [
        'env', 'example', 'config', 'cfg', 'conf', 'ini', 'properties',
        'prop', 'settings', 'toml', 'hcl', 'tf', 'tfvars', 'lock',
        'gitignore', 'gitattributes', 'gitmodules', 'dockerignore',
        'dockerfile', 'containerfile', 'ignore', 'npmrc', 'yarnrc',
        'babelrc', 'eslintrc', 'prettierrc', 'stylelintrc', 'editorconfig',
        'license', 'readme', 'version', 'manifest', 'webmanifest',
        'tmp', 'temp', 'cache', 'graphql', 'proto', 'thrift', 'avro',
        'capnp', 'flatbuf', 'htaccess'
    ],

    VirtualMachine: [
        'vfd', 'vhd', 'vud', 'vmc', 'vsv', 'log', 'vmdk', 'dsk', 'nvram',
        'vmem', 'vmsd', 'vmsn', 'vmss', 'std', 'vmtm', 'vmx', 'cfg',
        'vmxf', 'vbox', 'vdi', 'vbox-extpack', 'hdd', 'pvs', 'sav',
        'cow', 'qcow', 'qcow2', 'qed'
    ],

    Web: [
        'chm', 'dtd', 'html', 'htm', 'xhtml', 'xht', 'mht', 'mhtml',
        'maff', 'webarchive', 'asp', 'aspx', 'adp', 'bml', 'cfm', 'cgi',
        'ihtml', 'jsp', 'las', 'lasso', 'lassoapp', 'pl', 'php', 'phtml',
        'shtml', 'stm', 'atom', 'xml', 'eml', 'jsonld', 'kprx', 'md',
        'metalink', 'metal', 'ps', 'rss', 'se', 'zim'
    ],

    GameData: [
        'wad', 'pak', 'pk3', 'pk4', 'bsp', 'map', 'mdl', 'md2', 'md3',
        'md5', 'dat', 'roq', 'sav', 'uasset', 'uax', 'umap', 'umx', 'unr',
        'upk', 'ut2', 'ut3', 'utx', 'uxx', 'grp', 'itm', 'pbo', 'sqf',
        'sqm', 'rbxl', 'rbxm', 'gbx', 'dds', 'vpk', 'vtf', 'vmf', 'vmt',
        'gcf', 'ncf', 'mpq', 'w3x', 'w3m', 'sc2map', 'sc2assets', 'hpi',
        'gp4', 'big', 'hog', 'goo', 'sav', 'esm', 'esp', 'bsa', 'ba2'
    ],
};

/**
* Маппинг категория → имя иконки (компонент в public/icons/formats/)
*/
export const categoryIconMap: Record<string, string> = {
    Documents: 'Documents',
    Spreadsheets: 'Spreadsheets',
    Slides: 'Slides',
    PDF: 'Pdf',
    Images: 'Image',
    Video: 'Video',
    Audio: 'Audio',
    Archives: 'Archives',
    EBooks: 'Ebooks',
    Vector: 'Vector',
    '3D': '3D',
    CAD: 'CAD',
    GIS: 'GIS',
    Subtitles: 'Subtitles',
    Crypto: 'Crypto',
    Fonts: 'Fonts',
    APK: 'Apk',
    Email: 'Email',
    Scientific: 'Scientific',
    Medical: 'Medical',
    MachineLearning: 'MachineLearning',
    Finance: 'Finance',
    Publishing: 'Publishing',
    Bibliography: 'Bibliography',
    Project: 'Project',
    Electronics: 'Electronics',
    Satellite: 'Satellite',
    Bioinformatics: 'Bioinformatics',
    Markdown: 'Markdown',
    JS: 'JS',
    HTML: 'HTML',
    CSS: 'CSS',
    LaTeX: 'Latex',
    JSON: 'JSON',
    Database: 'Database',
    Disk: 'Disk',
    SourceCode: 'SourceCode',
    Executable: 'Executable',
    Config: 'Config',
    VirtualMachine: 'VirtualMachine',
    Web: 'Web',
    GameData: 'GameData',
};

/**
 * Инвертированный маппинг расширение → категория
 */
const extensionToCategory: Record<string, string> = {};

for (const [category, extensions] of Object.entries(formatCategories)) {
    for (const ext of extensions) {
        extensionToCategory[ext] = category;
    }
}

export function getCategoryByExtension(extension: string): string | undefined {
    return extensionToCategory[extension.toLowerCase()];
}

export function getIconNameByExtension(extension: string): string | undefined {
    const category = getCategoryByExtension(extension);
    if (!category) return undefined;
    return categoryIconMap[category];
}