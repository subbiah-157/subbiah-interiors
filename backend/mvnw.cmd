@echo off
setlocal
if exist "C:\Users\dell\.m2\apache-maven-3.9.9\bin\mvn.cmd" (
  call "C:\Users\dell\.m2\apache-maven-3.9.9\bin\mvn.cmd" %*
) else (
  mvn %*
)

