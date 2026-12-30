"""Build the three desktop packages after npm run build."""
from pathlib import Path
import os,shutil,struct,subprocess,plistlib,zipfile,tempfile
out=Path('release').absolute()
out.mkdir(exist_ok=True)
def build(target,arch,dest):
    flags='-s -w'+(' -H=windowsgui' if target=='windows' else '')
    subprocess.run(['go','build','-buildvcs=false','-trimpath','-ldflags',flags,'-o',str(dest),'.'],env=dict(os.environ,GOOS=target,GOARCH=arch,CGO_ENABLED='0'),check=True)
build('windows','amd64',out/'Axiom-Windows-x64.exe')
with tempfile.TemporaryDirectory() as d:
    tmp=Path(d)
    tree=tmp/'deb'
    for folder in ['DEBIAN','usr/bin','usr/share/applications','usr/share/pixmaps']:
        (tree/folder).mkdir(parents=True,exist_ok=True)
    (tree/'DEBIAN/control').write_text("""Package: axiom-univr
Version: 1.1.0~beta1
Architecture: amd64
Maintainer: Wu Xuan
Depends: xdg-utils
Recommends: chromium | google-chrome-stable
Description: Axiom - Informatica a Verona
""")
    (tree/'usr/share/applications/axiom.desktop').write_text("""[Desktop Entry]
Type=Application
Name=Axiom
Icon=axiom
Exec=axiom-univr
Categories=Education;Science;
Terminal=false
""")
    shutil.copy('public/logo.svg',tree/'usr/share/pixmaps/axiom.svg')
    build('linux','amd64',tree/'usr/bin/axiom-univr')
    subprocess.run(['dpkg-deb','--root-owner-group','-Zgzip','-b',str(tree),str(out/'Axiom-Linux-amd64.deb')],check=True)
    app=tmp/'Axiom.app/Contents'
    (app/'MacOS').mkdir(parents=True)
    (app/'Resources').mkdir()
    (app/'Info.plist').write_bytes(plistlib.dumps(dict(CFBundleName='Axiom',CFBundleDisplayName='Axiom',CFBundleIdentifier='it.wuxuan.axiom',CFBundleShortVersionString='1.1.0',CFBundleVersion='2',CFBundlePackageType='APPL',CFBundleExecutable='Axiom',CFBundleIconFile='Axiom.icns',LSMinimumSystemVersion='12.0')))
    png=Path('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png').read_bytes()
    (app/'Resources/Axiom.icns').write_bytes(struct.pack('>4sI4sI',b'icns',len(png)+16,b'ic10',len(png)+8)+png)
    fat=bytearray(struct.pack('>II',0xcafebabe,2)+bytes(40))
    for k,arch in enumerate(['amd64','arm64']):
        build('darwin',arch,tmp/arch)
        data=(tmp/arch).read_bytes()
        cpu,subtype=struct.unpack_from('<II',data,4)
        fat+=bytes(-len(fat)%16384)
        struct.pack_into('>IIIII',fat,8+k*20,cpu,subtype,len(fat),len(data),14)
        fat+=data
    exe=app/'MacOS/Axiom'
    exe.write_bytes(fat)
    exe.chmod(0o755)
    with zipfile.ZipFile(out/'Axiom-macOS-Universal.zip','w',zipfile.ZIP_DEFLATED) as z:
        for f in app.rglob('*'):
            if f.is_file():z.write(f,f.relative_to(tmp))
