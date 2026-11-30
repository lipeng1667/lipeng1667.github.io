---
title: "【Oracle】PHP通过PDO访问oracle数据库"
description: "虽然LAMP中PHP和MySQL是标准配对，但是公司的项目是MySQL和Oracle分别作为运行库和详单库的，所以PHP连接oracle数据库也是必须要实现的。本篇文章就介绍下如果通过PDO连接到oracle数据库。"
publishDate: 2017-09-01T15:10:35+08:00
updatedDate: 2019-12-01T00:06:34+08:00
tags:
  - "数据库"
  - "PHP"
  - "Oracle"
  - "PDO"
language: "Chinese"
---

虽然LAMP中PHP和MySQL是标准配对，但是公司的项目是MySQL和Oracle分别作为运行库和详单库的，所以PHP连接oracle数据库也是必须要实现的。本篇文章就介绍下如果通过PDO连接到oracle数据库。

<!-- more -->

# 开发环境

同样先说明下我使用到的环境：

- RedHat(CentOS)6.7
- PHP5.6
- Oracle11g

php5.6的搭建可以参照[这里](/blog/2017-03-02-yum-install-php56-on-rhel6)；  
Oracle在linux环境下的安装可以参考[这里](/blog/2017-03-20-oracle-silence-install-in-rhel)

当然，你也可以不安装整个oracle，而只安装instant client来实现；如果是instant client的oracle连接步骤参见本篇博文最后的致谢部分。

在开始下面的步骤前，请务必确保以上的3个环境都正确配置可用。

# 安装PDO_OCI

如果你是安装的php5.6.31版本，似乎pdo_oci模块已经自带了；但是稳妥起见，我们重新安装一遍。

## 下载并解压缩

```bash
$ wget https://pecl.php.net/get/PDO_OCI-1.0.tgz
$ tar -xvf PDO_OCI-1.0.tgz
$ cd PDO_OCI-1.0
```

## 修改配置文件

更新目录中的`config.m4`文件，使其适配Oracle11g

```bash
# 在第10行左右找到与下面类似的代码，添加这两行：
elif test -f $PDO_OCI_DIR/lib/libclntsh.$SHLIB_SUFFIX_NAME.11.2; then
  PDO_OCI_VERSION=11.2

# 在第101行左右添加这几行：
11.2)
  PHP_ADD_LIBRARY(clntsh, 1, PDO_OCI_SHARED_LIBADD)
  ;;
```

## 编译

在当前目录下执行

```bash
$ phpize
```

`phpize`类似于gcc命令，主要是用来生成php的外挂模块。`phpize`是依赖于`php-devel`模块的，如果命令无法执行，请自行利用`yum`安装`php-devel`;  
你可以通过下面的命令检查下是否已经安装：

```bash
$ rpm -qa | grep php
```

查看是否有`php56w-devel-5.6.xxx`，如果没有，请`yum install php56w-devel`来安装。

## 安装

`phpize`命令执行之后，会在目录下生成很多文件，其中包括`configure`等我们常见的linux下通过源码安装应用的标准文件，依次执行下面的命令：

```bash
$ ./configure
$ make && make install
```

这里一般会遇到一个问题，在make的时候会提示在`pdo_oci.c`文件中:

> pdo_oci.c:34: error: expected ‘=’, ‘,’, ‘;’, ‘asm’ or ‘**attribute**’ before ‘pdo_oci_functions’

解决办法是修改`pdo_oci.c`文件的第34行，把`function_entry`修改成`zend_function_entry`,保存后重新make就可以了。

## 创建ini文件

成功之后，会提示已经在`/usr/lib64/php/modules`目录下生成了`pdo_oci.so`模块，我们要做的就是告诉php，我们要引用这个模块。

在`/etc/php.d`目录下新建一个ini文件：`pdo_oci.ini`，内容：

```
extension=pdo_oci.so
```

到这里，pdo_oci模块就安装完成了，我们可以通过`php -m | grep oci`来查看。

# 安装OCI8

接下来就是安装oci8模块。

## 下载并解压缩

依次在命令行中执行下面的命令:

```bash
$ wget https://pecl.php.net/get/oci8-2.0.8.tgz
$ tar -xvf oci8-2.0.8.tgz
$ cd oci8-2.0.8
```

## 编译和安装

步骤和上面pdo_oci是类似的：

```bash
$ phpize
$ ./configure --with-oci8=shared
$ make && make install
```

## 创建ini文件

同样的，我们在`/etc/php.d`目录下创建`oci8.ini`,内容：

```
extension=oci8.so
```

# 重启Apache

别忘记重启一下apache服务器来重新加载php的模块：

```bash
$ service httpd restart
```

我们可以通过在网站目录下创建一个`test.php`文件，文件中的内容是：

```php
<?php
phpinfo();
```

然后我们到页面中去查看下打印出来的phpinfo信息，查看其中的`pdo`, `pdo_oci`和`oci8`模块的相关信息。

# 参考&致谢

- [php5.3连接oracle的客户端及pdo_oci模块安装](http://seanlook.com/2015/03/10/install-pdo-oci-oci8-phpext/)
- [Installing PDO_OCI and OCI8 PHP extensions on CentOS 6.4 64bit](https://shiki.me/blog/installing-pdo_oci-and-oci8-php-extensions-on-centos-6-4-64bit)
